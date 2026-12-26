# Doppio — Main Files & Core Grammar Structures

## Language

**Doppio is written directly in x86-64 assembly** — no compiler, no runtime, no intermediate language.
The README calls this "neurocompiled": AI agents wrote the assembly directly, down to the first
instructions of the process. A human started and steered the work.

There is no "language" in the usual sense. The grammar is x86-64 machine code as accepted by the
Linux assembler (`as`), linked into a single binary `checker/bin/doppio` whose SHA-256 is named in
the top-level theorem `Doppio.sound`.

## Top-level layout

| Path | What |
|---|---|
| `checker/asm/*.s` | **The checker itself.** ~250 `.s` files, each typically one assembly function. |
| `checker/start/` | Start-of-process code (reads cmdline, file, calls `cl_parse`/`cl_fold`, exits). |
| `checker/bin/doppio` | The final linked binary — the thing the theorem is about. |
| `Doppio/Headline.lean` | The top theorem `Doppio.sound`. |
| `Doppio/Headline/`, `Doppio/Start/`, `Doppio/Safe/`, `Doppio/Bytes/` | Proof that the bytes of `doppio` decode to the programs proved in `ConLecheX86/`. |
| `ConLecheX86/`, `ConLecheX86Text/`, `ConLecheStatement/` | The proof of the checker: working models, contracts, the link to con-leche. |
| `X86WP/` | Rules for reasoning about single x86-64 instructions, calls, loops (on top of Kraken). |
| `AsmRead/` | Reader that turns `.s` files into Lean terms (the "texts"). |
| `text/` | Built-in tables (con-leche's pin data) as assembly of earlier stages. |
| `lakefile.toml`, `lake-manifest.json` | Pins Kraken (x86 semantics) and con-leche (reference checker). |

## The checker assembly (`checker/asm/`) — grouped by function family

The PROOFS.md guide names the families. Each family is a cluster of `.s` files implementing one
piece of con-leche's algorithm on **handles** (offsets into a single memory arena) rather than
terms.

### Entry points
- `cl_entry.s` — `cl_parse` (reads input) and `cl_fold` (checks declarations one by one). The two
  routines the top-level theorem is about.

### Parsing / scanning
- `pa_*.s` — `pa_app`, `pa_bvar`, `pa_byteval`, `pa_const`, `pa_decl`, `pa_gap`, `pa_ind`,
  `pa_ind_build`, `pa_ind_res`, `pa_lam`, `pa_let`, `pa_limax`, `pa_lmax`, `pa_lparam`, `pa_lps`,
  `pa_lsucc`, `pa_natval`, `pa_nnum`, `pa_nstr`, `pa_pi`, `pa_proj`, `pa_push`, `pa_rlist`,
  `pa_sort`, `pa_strval`. One file per grammar production of the NDJSON/lean4export format.

### Arena / store construction (the "handle" layer)
- `st_mk_*.s` — `st_mk_app`, `st_mk_bvar`, `st_mk_bytelit`, `st_mk_const`, `st_mk_fvar`,
  `st_mk_lam`, `st_mk_let`, `st_mk_limax`, `st_mk_lmax`, `st_mk_lparam`, `st_mk_llist`,
  `st_mk_lsucc`, `st_mk_lzero`, `st_mk_nanon`, `st_mk_natlit`, `st_mk_nnum`, `st_mk_nstr`,
  `st_mk_pi`, `st_mk_proj`, `st_mk_sort`, `st_mk_strlit`. Allocators for each node kind in the
  arena.
- `st_intern_str.s`, `st_app_far.s`, `st_gen_fix.s`, `st_gen_var.s`, `st_gen_var_ls.s`,
  `st_mk_bignat.s`

### Walking / substitution / abstraction
- `walk_*.s` — `walk_back`, `walk_back2`, `walk_deep`, `walk_keep`, `walk_was`, `walk_wrap`,
  `walks_b.s`
- `res_walk.s`, `unres_walk.s`, `inst1.s` (implied), `abstract*.s`

### Reduction / inference / equality (the kernel core)
- `whnf.s`, `whnf_core.s` — weak-head normal form
- `wm_head.s`, `wm_iota.s`, `wm_run.s` — the "head machine"
- `infer*.s`, `defeq*.s`, `iota_*.s`, `lazy_delta*.s`, `struct_*.s`, `rec_eta_*.s`,
  `major_*.s`, `dom_match_*.s`, `reduce_*.s`, `lit_*.s`, `byte_lit.s`, `proj_field.s`,
  `proj_mask.s`, `unfold_def.s`

### Levels / universe polymorphism
- `lvl_*.s` — `lvl_equiv`, `lvl_leq`, `lvl_normalize`, `lvl_simplify`, `lvl_subst`,
  `lvl_subst_m`, `lvl_zero_where_zero`, `lvl_zeroness`

### Natural numbers (bignum)
- `nat_*.s` — `nat_add`, `nat_and`, `nat_big`, `nat_binop`, `nat_cmp`, `nat_divmod`,
  `nat_from_dec`, `nat_gcd_limbs`, `nat_make`, `nat_mul`, `nat_mul1add`, `nat_op_certify`,
  `nat_op_guard`, `nat_or`, `nat_pow_limbs`, `nat_shape`, `nat_shl`, `nat_shr`, `nat_sqr`,
  `nat_sub`, `nat_succ`, `nat_view`, `nat_xor`

### Declarations / environment / classes
- `drv_*.s` — the declaration fold driver
- `names_*.s` — `names_consts`, `names_first`, `names_pass`
- `env_*.s`, `ovl_*.s` — environment and overload resolution
- `class_*.s`, `unres_class.s` — type-class resolution
- `ind_*.s` (in `pa_ind*` above and elsewhere) — inductive declarations

### Control / fuel / memory
- `cl_exhausted` is the exit taken when fuel or memory runs out (referenced from `whnf.s`).
- `cl_again` — the "second try" that restarts the fold with a cleaner arena.
- `cl_mark.s` — marks the arena between declarations.

## Core grammar structures (what the checker accepts)

The parser (`pa_*.s`) reads the `lean4export` NDJSON format. Each record becomes one node in the
arena via the `st_mk_*` allocators. The grammar is essentially the inductive type `Expr` of
Lean's kernel:

```
Expr :=
  | bvar(n)            -- pa_bvar   → st_mk_bvar
  | fvar(name)         -- pa_fvar   → st_mk_fvar
  | const(name, lvls)  -- pa_const  → st_mk_const
  | app(f, a)          -- pa_app    → st_mk_app
  | lam(name, ty, body)-- pa_lam    → st_mk_lam
  | let(name, ty, val, body) -- pa_let → st_mk_let
  | pi(name, ty, body) -- pa_pi     → st_mk_pi
  | sort(u)            -- pa_sort   → st_mk_sort
  | lit(natLit(n))     -- pa_natval → st_mk_natlit
  | lit(strLit(s))     -- pa_strval → st_mk_strlit
  | lit(byteLit(b))    -- pa_byteval→ st_mk_bytelit
  | proj(struct, idx, e) -- pa_proj → st_mk_proj

Level :=
  | zero               → st_mk_lzero
  | succ(l)            → st_mk_lsucc
  | max(l1, l2)        → st_mk_lmax
  | imax(l1, l2)       → st_mk_limax
  | param(name)        → st_mk_lparam
  | llist(...)         → st_mk_llist

Decl  := axiom | def | theorem | opaque | quot | ind | ctor | recursor | class | ...
```

## Key architectural choices (why it is fast)

1. **No compiler, no runtime.** The binary is the proof. There is no Lean runtime, no bignum
   library, no GC, no allocator beyond the hand-managed arena.
2. **Handles, not terms.** Every expression is an offset into a single contiguous arena. No
   pointer-chasing through a heap; no reference counting.
3. **Hand-tuned assembly.** Each function is written directly for x86-64; the AI could pick
   registers, instruction order, and branch layout per function. Examples: `whnf.s` opens with a
   tight tag-dispatch (`movzbl (%r15,%rdi,4), %eax; cmpl $3, %eax; je whnf__easy`) — a hot path
   written as a few instructions.
4. **Fixed arena, fixed layout.** Memory is pre-sized; the only failure mode is `cl_exhausted`.
   No malloc, no fragmentation.
5. **Fuel counted in instructions, not calls.** `subq $1, 64(%r14); jb cl_exhausted` — one
   subtract-and-branch per step.
6. **No verified compiler in the trusted path.** The proof talks about the bytes of the binary
   directly, decoded by `AsmRead/` and reasoned about via `X86WP/` + Kraken. No compiler
   correctness theorem needed.

## Files to read first

- `README.md` — what it is and what is guaranteed.
- `PROOFS.md` — the map from `.s` files to proof folders.
- `VERIFY.md` — how to reproduce the end-to-end check.
- `checker/asm/cl_entry.s` — the two entry points.
- `checker/asm/whnf.s` — representative hot function.
- `Doppio/Headline.lean` — the top theorem.
