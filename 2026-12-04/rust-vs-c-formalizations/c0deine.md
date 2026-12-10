# T-Brick/c0deine — verified analysis

Source: shallow clone at `~/projects/c0deine` (git `--depth 1`,
https://github.com/T-Brick/c0deine). Latest commit on clone:
**T-Brick <thea@theabrick.com>, Fri Nov 20 2026 — "purity fixed + better output"**.

## What it actually is

**c0deine is a reference compiler for C0 (the CMU pedagogical C subset),
written entirely in Lean 4.** From the README:

> *"C0deine is a reference compiler for c0. It is written in Lean 4, which
> allows us to express the formal semantics in the same language as the
> compiler itself."*

- **Language of implementation:** Lean 4 (74 `.lean` files, `lean-toolchain = leanprover/lean4:v4.35.0`)
- **Build:** standard Lake project (`lakefile.lean`, `C0deine/`, `Main.lean`)
- **Deps:** Batteries, Mathlib, and T-Brick's own `Numbers`, `ControlFlow`, `lean-wasm`
- **Backend:** emits **WebAssembly** (WAT + WASM)
- **C backend exists** (`C0deine/Target/C.lean`, 6.2 KB) — README says *"we hope to also target C"* but the file is already in the tree
- **Proof layer prototype exists** (`C0deine/Experimental/Prover/`) — a Lean-in-Lean tactics interface for C0 programs

## Relationship to C

C0 is a **safe teaching subset of C** used in CMU 15-122. Per `langs.md`,
differences from C (verbatim from the C0 reference manual):

> - No unions
> - No casting
> - No pointer arithmetic
> - No `sizeof` operator
> - No address-of operator (`&`)
> - No storage modifiers (`static`, `volatile`, `register`, `extern`)
> - No labels, `goto`, `switch`, or `do ... while` loops
> - No assignment in expressions
> - No floating point datatypes or literals
> - No complex types
> - No `unsigned` or other integral types besides `int`
> - Struct types may not be local variables or return types
> - No comma separated expressions
> - No explicit memory deallocation
> - Allocation is done using types, not a size in bytes
> - No fixed size arrays
> - No stack-allocated arrays

Plus C0-specific additions: **contracts** (`@requires`, `@ensures`, `@assert`,
`@loop_invariant`), **`char`**, **`string`**, and **Boehm GC** (no `free`).

**c0deine targets C0, not C.** It cannot consume a `.c` file. To compare with
C, you would need to (a) restrict to the C0 fragment, or (b) use the
**work-in-progress `Target/C.lean`** to emit C from C0.

## What are L1 / L2 / L3 / L4

**These are the four incremental milestones from CMU 15-411 (Compiler Design),
where students build a compiler for progressively richer languages ending at C0.**
Links in `langs.md` point at Prof. Jan Hoffmann's lab PDFs for the 23 semester.

| Level | Adds |
|---|---|
| **L1** | integer variables + straight-line code |
| **L2** | control flow (`if`, `while`), booleans |
| **L3** | user-defined functions (beyond `main`), `typedef` |
| **L4** | pointers, structs, arrays (still no pointer arithmetic) |
| **C0** | `char`, `string`, contracts, GC, full C0 reference |

**These are not sub-languages of C0 in c0deine's design sense** — they are
the standard course milestones, which c0deine mirrors so that its own
implementation can be checked against `cc0` (the reference C0 compiler)
level-by-level. `langs.md` documents deviations explicitly:
- `error` keyword is reserved in *all* levels (not just C0)
- `#use` directive allowed in L3/L4
- **No purity checks** on contracts → contracts cannot be dynamically checked
- A documented `cc0` bug: some assign-ops occur out of order

## Verification status (measured, not guessed)

Actual counts from the clone:

| Metric | Value |
|---|---|
| `.lean` files | **74** |
| total `sorry` | **43** |
| total `axiom` | **0** |
| total `theorem` / `lemma` | **17** |

The single largest proof file is
**`C0deine/Type/SyntaxTree/Dynamics/Determinism.lean`** — **7 theorems, 8 sorry**.
There are also `Preservation.lean`, `Progress.lean`, `Step.lean`,
`Transitivity.lean` — the standard **type-soundness** structure
(progress + preservation), which is *real* mechanical semantics, not just docs.

**But:** the README states explicitly:

> *"No phases of the compiler are currently proven correct, but we are hoping
> to do so in the future."*

So the truthful summary is:
- **Semantics mechanized:** partial (type system + dynamics with sorry)
- **Compiler proven correct:** ❌ no — none of parse / typecheck / IR-lower / wasm-emit phases has a correctness theorem
- **Roadmap:** proofs *about C0 programs* via the `Experimental/Prover/` prototype

## Papers

**No peer-reviewed paper about c0deine was found.** Verified:

- No `CITATION.cff`, no `AUTHORS`, no `.pdf`, no `.tex` in the tree
- Only 4 `.md` files: `README.md`, `langs.md`, `proofs.md`, `C0deine/Experimental/README.md`
- No `arxiv` / `doi` / `proceedings` / `publication` mentions anywhere

`proofs.md` is a **design sketch**, not a paper — it explains how C0 code
should correspond to Lean tactic states (assignment = new hypothesis, if =
case split, contract = new goal) and proposes the `def prog : Tst.Prog :=
C0.parse_typecheck "..."` pattern.

**Author:** Thea Brick (`thea@theabrick.com`), with **James Gallicchio**
credited in the README for the initial parser, and thanks to the Lean Community
Zulip. No separate paper track.

## Repository layout (depth 1–2, non-`.lake`)

```
BuildWasm.lean            # wasm_builder entry
C0deine.lean              # library root
Main.lean                 # compiler entry
Makefile
README.md
langs.md                  # L1..C0 + C0-vs-C diff + deviations
proofs.md                 # design sketch for proving C0 programs
lakefile.lean, lake-manifest.json, lean-toolchain
bin/                      # bin/c0c
libs/                     # C0 stdlib (headers)
testing/                  # 180 .c0 + 37 .l4 test files

C0deine/
  AbsAsm/                 # abstract assembly
  Ast/                    # Ast.lean, Statics.lean, Dynamics.lean, Abstractor.lean
  Config/                 # Language.lean (L1..C0 selection)
  Context/                # Label.lean, Temp.lean (state)
  ControlFlow/            # Relooper (CFG → structured)
  Directive/              # #use etc.
  Experimental/           # Prover/ (C0 proofs), plus README
  IrTree/                 # IrTree.lean, IrTrans.lean
  Parser/                 # Basic, Cst, ParserT
  Target/                 # C.lean, Wasm/ (compilation targets)
  Type/                   # SyntaxTree/ (Anno, Context, Decl, Expr, Stmt, LValue)
                          #   Dynamics/ (Step, Determinism, Preservation, Progress, Transitivity)
  Utils/, X86/            # misc + X86 (experimental)
```

## File inventory

| Extension | Count | Meaning |
|---|---|---|
| `.c0` | 180 | C0 test programs |
| `.lean` | 74 | implementation + proofs |
| `.l4` | 37 | L4 test programs |
| `.h0` | 6 | C0 library headers |
| `.md` | 4 | docs |
| `.js`, `.sh`, `.json`, `.h` | few | tooling |

## Summary table

| Claim | Verified? |
|---|---|
| Written in Lean 4 | ✅ yes (74 `.lean`, `v4.35.0`) |
| Reference compiler for C0 | ✅ yes (README verbatim) |
| Compiler for C | ❌ **no** — C0 only, but `Target/C.lean` is a start |
| Targets WebAssembly | ✅ yes (WAT + WASM) |
| Targets C | 🟡 file exists (`Target/C.lean`), README calls it future |
| Targets x86-64 | 🟡 `X86/` dir exists, likely experimental |
| L1–L4 are CMU 15-411 labs | ✅ yes (links in `langs.md`) |
| Full C0 supported | ⚠️ partial — see `langs.md` deviations |
| Compilation proven correct | ❌ **no** (README: "no phases … proven correct") |
| Type soundness partially mechanized | ✅ yes (`Type/SyntaxTree/Dynamics/` — progress/preservation/determinism, all with sorry) |
| Total `sorry` | **43** |
| Total `axiom` | **0** |
| Total theorems | **17** |
| Has published paper | ❌ no — only in-tree `.md` |
| Authors | Thea Brick; parser credit to James Gallicchio |
| Purpose | Implement + verify C0 compiler in Lean; ultimately prove C0 programs |
| Name | Pun on codeine / Lean (README discusses it explicitly) |

## Where c0deine fits in the Rust-vs-C comparison

c0deine is **the closest C-family analog to Anneal/Aeneas on the Rust side**:
a from-scratch compiler written in Lean with mechanized semantics, aimed at
future proofs. It is **not** a port of an existing verified compiler the way
rdevshp/fanlong are for CompCert-C.

| Side | Tool | What it is | Proofs today |
|---|---|---|---|
| C (CompCert) | **rdevshp/c_operational_semantics_lean4** | Lean port of CompCert front-end (lexer, LR parser, Cabs, Csyntax) | ❌ |
| C (CompCert) | **fanlong/compcert4lean** | Lean port of CompCert back-end (Clight→RTL→asm) | ❌ |
| C0 | **c0deine** | From-scratch C0 compiler in Lean + partial semantics | ❌ (17 thms, 43 sorry) |
| Rust | **AeneasVerif/aeneas** | MIR→LLBC→Lean translator, safe-only | ❌ (translation is trusted, proofs are user-written) |
| Rust | **google/anneal** | MIR→Lean with mechanised MIR semantics, unsafe-targeted, 3,549 ⭐ | 🟡 (mechanised semantics in flight, partial refinement vs `lean-miri`) |
| Rust | **JaviMuller/MiniRust-to-Lean** | Executable Lean port of MiniRust | ✅ (13 worked `{P}s{Q}` triples) |

**Bottom line:** c0deine is ambitious and structurally sound (progress +
preservation + determinism scaffolding, real `Target/C.lean`, real proof
prototype), but at its current commit it is **a compiler implementation with
partial semantics**, not a verified compiler. It is closer to Aeneas (build
it, prove it later) than to CompCert (already verified, port it).

If the goal is "verified C compiler in Lean", c0deine is **not** that — it's
the C0 story. For full C, rdevshp + fanlong + a future `Cprint` remain the
relevant stack.
