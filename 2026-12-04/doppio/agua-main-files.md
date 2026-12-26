# con-agua — Main Files & Core Grammar Structures

## Language

con-agua is written in **L**, a small first-order language designed for the project.
L is defined in `ConAgua/L/` and has a **verified compiler** (`ConAgua/Compiler/`) that lowers L
to x86-64 assembly. The compiled output is committed as a single file, `checker.s`, which is
linked with a small C harness (`main.c`) and embedded pin data (`pins.bin`) to produce the final
`./checker` binary.

So the pipeline is:

    L source (ConAgua/Arena/*.lean, ConAgua/Checker/*.lean, ...)
        │
        │  verified compiler (ConAgua/Compiler/)
        ▼
    checker.s   (committed x86-64 assembly, ~1800 functions)
        │
        │  assembler + linker + main.c + pins.bin
        ▼
    ./checker   (the binary the end-to-end theorem is about)

L is *not* a general-purpose language. Its design is shaped by what the verified compiler and the
simulation proof can handle.

## L — grammar (from `ConAgua/L/Syntax.lean`)

### Values
- One value type: `Word = UInt64`, with wrapping `+ - *`, `& | ^`, shifts mod 64.
- No division operator (Kraken has no `div`); divide by powers of two with `>>`.
- `mulhi(a, b)` gives the high word of the 128-bit product.

### Expressions (`Expr`) — pure, no calls, no side effects
```
Expr :=
  | const(w)                -- 64-bit literal
  | var(x)                  -- local variable (index into frame)
  | bin(op, a, b)           -- op ∈ {add, sub, mul, and, or, xor, shl, shr, mulhi}
  | ld8(a, i)               -- byte i of byte array a, zero-extended
  | ld64(a, i)              -- word i of word array a
  | len8(a), len64(a)       -- array lengths
  | cmpw(c, a, b)           -- comparison as 0/1 word (c ∈ {eq,ne,ult,ule,slt,sle})
  | ldc(d, i)               -- byte i of a constant byte string d (read-only data)
  | glob(g)                 -- global variable
  | ld64t(a, t, i)          -- word i of tier t of tiered array a
  | len64t(a, t)
  | ld8x8(s, i)             -- little-endian word of 8 bytes from source s
  | ld32t(a, t, i)          -- 32-bit element, zero-extended
```

### Conditions (`Cond`) — separate type, short-circuit `&&` `||` `!`
```
Cond := e == e | e != e | e < e | e <= e | e > e | e >= e   -- unsigned
      | e <ₛ e | e ≤ₛ e                                      -- signed
      | c && c | c || c | !c                                 -- short-circuit
```

Short-circuit matters: `i < b.len() && is_ws(b[i])` must not read `b[len]`.

### Statements (`Stmt`)
```
Stmt :=
  | x := e                       -- assign
  | A.u8[i] := e                 -- byte store
  | A.u64[i] := e                -- word store
  | s1; s2                       -- sequence
  | if c then s1 else s2
  | while c do s
  | break
  | return e                     -- also return (e1, e2, ...) for several results
  | x := call f(args)            -- also (x1,x2,...) := call f(args)
  | abort
  | skip
```

### Functions / program
- `FunDecl`: `nparams`, `nlocals`, body. A function returns a list of words; falling off the end
  returns `[]`.
- `Prog`: a list of named functions. The checker is one `Prog` of ~1800 functions.

### Memory (`Mem`)
- A **fixed** set of byte arrays and a **fixed** set of word arrays, each named by a static index
  (`ArrId`).
- Lengths are fixed for a run. A growable vector is a fixed-capacity array plus a length word;
  growing past capacity is an explicit `abort`.
- Word arrays come in two **tiers** (`TieredArray`): tier 0 (the normal array) and tier 1 (the
  "scratch" tier, addressed by bit 40 of the index). This is how con-agua models con-ron's
  scratch/promoted memory.
- Global word variables (`GVar`) live in a separate store.
- **No pointers, no address arithmetic across arrays, no heap allocation.** An array is a static
  index; every access is bounds-checked.

### What is absent on purpose
- No pointers, no pointer arithmetic.
- No heap allocation (arrays are fixed-size for a run).
- No closures, no higher-order functions.
- No exceptions other than `abort` and the three `Err` constructors
  (`outOfFuel`, `oob`, `noFun`, `abort`).

## Top-level layout of the repo

| Path | What |
|---|---|
| `ConAgua/L/` | **The language L.** Syntax, semantics, notation, logic, write sets, non-interference, model generator. ~38 files. |
| `ConAgua/Compiler/` | **The verified compiler.** Inliner, bounds-check analysis, entry stub, simulation proof (`compile_correct`), well-formedness. |
| `ConAgua/AsmFile/` | Assembler-file parser (`include_asm`), the file equation. |
| `ConAgua/Scan/` | NDJSON scanner (mirrors con-ron's `scan_fast.rs`). |
| `ConAgua/Front/` | Frontend: fields, id tables, records into the stores. |
| `ConAgua/Rom/` | Pin data encoding, generator, readers. |
| `ConAgua/Arena/` | **The twin's mirror.** Stores, cons tables, memos, the pool, levels, expression operations, whnf, defeq, infer, inductives, declarations, environment, frozen buffer; models, specs, refinements. |
| `ConAgua/Checker/` | **The whole program** (`Prog.lean`, generated), the entry, the stages, the fold, the compiled code (`Asm*.lean`), the parallel mode's L proofs. |
| `ConAgua/Final/` | Final theorems, the twin's pipeline, the stub and the driver on the machine. |
| `ConAgua/Audit/`, `ConAgua/Census/`, `ConAgua/E2E/` | Axiom ledger, census, differential testing. |
| `ConAguaAsm/` | Reads `checker.s`. |
| `checker.s` | **The committed assembly** — output of the verified compiler. |
| `main.c` | Small trusted C harness: reads input, calls the checker, prints verdict. |
| `pins.bin` | Pin data (con-leche's Nat-operation pin variants + startup data), embedded via C23 `#embed`. |
| `reasons.h` | Abort-reason messages, generated from `scripts/reasons.tsv`. |
| `scripts/` | `asm_file.py`, `checker_prog.py`, `modules_check.py`, `provenance.py`, `bench.py`, landing gates, etc. |

## The checker program (`ConAgua/Checker/Prog.lean`)

`Prog.lean` is **generated** by `scripts/checker_prog.py` from the modules in `ConAgua/Arena/`,
`ConAgua/Front/`, `ConAgua/Scan/`, etc. It is one L `Prog` of ~1800 functions. The compiled
assembly for it is split across `ConAgua/Checker/AsmPart*.lean` (17 parts) and reassembled into
`checker.s`.

Key modules that make up the checker:

- `Arena/Abs1.lean`, `ArRange.lean` — `abstract1Fast`, `abstractRangeFast`
- `Arena/AppStore.lean`, `LamStore.lean`, `LetStore.lean`, `ForallStore.lean`, ... — per-constructor
  hash-consing stores
- `Arena/ConstsResolveF.lean` — `constsResolveFFast` (the hot memoised resolver)
- `Arena/DefEq.lean`, `Infer.lean` — definitional equality and type inference
- `Arena/Whnf*.lean` (inside `Arena/`) — weak-head normal form
- `Arena/Level*.lean` — universe-level operations
- `Arena/Nat*.lean` — bignum on limbs
- `Arena/Env.lean`, `IndDecl*.lean`, `IndPos*.lean` — environment and inductives
- `Checker/FoldL.lean`, `DeclStep.lean` — the declaration fold
- `Checker/CmpSeq*.lean`, `CmpThreads*.lean` — the parallel/comparator mode
- `Checker/Prog.lean` — the generated whole program
- `Final/EndToEnd.lean` — the top theorem

## Core grammar structures (what the checker accepts)

Same as Doppio — the `lean4export` NDJSON format, i.e. Lean's kernel `Expr` inductive type. The
parser is in `ConAgua/Scan/` (mirror of con-ron's `scan_fast.rs`); the records are interned into
the arena stores in `ConAgua/Front/`.

## Key architectural choices

1. **A small, first-order language.** L has no pointers, no heap, no closures. This makes the
   semantics a total function of the AST and gives the compiler widths/static layout statically.
2. **A verified compiler.** `compile_correct` proves that the generated assembly simulates the L
   program. The proof is part of the trusted base.
3. **The twin pattern.** L code mirrors con-ron's Rust function for function; the Lean twin
   (`ConAgua/Arena/`) mirrors con-ron's Lean model. The top theorem chains:
   `assembly simulates L simulates twin simulates con-leche`.
4. **Fixed-size arenas, explicit abort.** Memory is pre-sized; growing past capacity is an
   explicit `abort` in the program. No malloc in the verified part.
5. **Tiered arrays.** The two-tier model mirrors con-ron's scratch/promoted memory so the twin
   proof carries over.
6. **Parallel mode outside the verified core.** `main.c` spawns threads and invokes the verified
   assembly once per declaration group; the parallel orchestration is not part of the proof.

## Files to read first

- `README.md` — human-written entry point.
- `OVERVIEW.md` — AI-written detailed exposition (the best single overview).
- `DESIGN.md` — decisions, measurements, findings (frozen 2026-10-22; new entries in
  `docs/design/<lane>.md`).
- `ConAgua/L/Syntax.lean` — the language grammar.
- `ConAgua/L/Semantics.lean` — the semantics (`StateT St (Except Err)` with Kleene-iteration
  fuel).
- `ConAgua/Checker/Prog.lean` — the generated whole program.
- `ConAgua/Final/EndToEnd.lean` — the top theorem.
- `checker.s` — the committed assembly (output of the verified compiler).
