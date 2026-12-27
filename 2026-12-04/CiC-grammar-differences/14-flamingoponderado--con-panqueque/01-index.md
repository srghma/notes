Based on my analysis of the `con-panqueque` repository, here is the comprehensive breakdown:

---

# Con-Panqueque: Expression Representation Analysis

## Overview

`con-panqueque` is fundamentally different from the other projects: it is **not** a new kernel, a metatheory formalization, or a translation validation tool.

It is a **source-level verified refinement development** porting `con-leche` to **Pancake**, a strict, first-order functional sub-language of CakeML. It uses [Flapjack](https://github.com/flamingoponderado/flapjack), a Lean 4 framework for writing and verifying Pancake programs. The current clone has uninitialized dependency submodules, so this analysis does not claim a built or end-to-end verified binary.

**Key insight**: `con-panqueque` does **not** define its own `Expr`, `Term`, or `AST` datatype. It directly imports and uses **`ConLeche.Expr`** from the `con-leche` submodule. Its innovation lies in how it *represents* and *manipulates* this pure Lean datatype in low-level, mutable Pancake memory using separation logic.

---

## 1. The Core Syntax: `ConLeche.Expr` (Inherited)

**Expected submodule location (not initialized in this clone):** `deps/con-leche/ConLeche/Kernel/Expr.lean`

As established in the `con-leche` analysis, the project relies on `ConLeche.Expr`, a hardened, verification-friendly subset of `Lean.Expr`:

```lean
inductive Expr where
  | bvar (i : Nat)                              -- Bound variable (de Bruijn index)
  | fvar (idx : Nat) (type : Expr)              -- Free variable (de Bruijn level + explicit type)
  | sort (u : Level)                            -- Universe level
  | const (n : Name) (us : List Level)          -- Constant with universe instantiation
  | app (f a : Expr)                            -- Function application
  | lam (type body : Expr)                      -- Lambda abstraction (no binder name/info)
  | forallE (type body : Expr)                  -- Dependent function type
  | letE (type value body : Expr)               -- Let expression
  | lit (l : Literal)                           -- Literal (Nat, String)
  | proj (structName : Name) (idx : Nat) (e : Expr)  -- Structure projection
```
*Note: No `mvar`, `mdata`, or `BinderInfo`. Every node has a packed `data : UInt64` field for O(1) hashing and bound checks.*

---

## 2. The Memory Representation: `ExprAt` (Separation Logic)

**Location:** `ConPanqueque/ExprRep.lean`

Since Pancake is a low-level language with explicit memory management, `con-panqueque` must define how `ConLeche.Expr` is laid out in memory. It does this using **separation logic predicates** over an immutable, append-only arena (heap).

```lean
/-- An expression in the arena: a block `[tag, data, fields…]`, tag = constructor index. -/
inductive ExprAt (h : Heap) : BitVec 64 → ConLeche.Expr → Prop
  | bvar {p v : BitVec 64} {i : Nat} (hp : p ≠ 0)
      (h0 : h p = some (.word 0))  -- Tag 0
      (hd : h (p + 8) = some (.word (ConLeche.Expr.bvar i).data.toBitVec)) -- Packed data word
      (h2 : h (p + 16) = some (.word v)) (hi : NatAt h v i) : ExprAt h p (.bvar i)

  | fvar {p v q : BitVec 64} {i : Nat} {ty : ConLeche.Expr} (hp : p ≠ 0)
      (h0 : h p = some (.word 1))  -- Tag 1
      (hd : h (p + 8) = some (.word (ConLeche.Expr.fvar i ty).data.toBitVec))
      (h2 : h (p + 16) = some (.word v)) (h3 : h (p + 24) = some (.word q))
      (hi : NatAt h v i) (hty : ExprAt h q ty) : ExprAt h p (.fvar i ty)

  -- ... (app, lam, forallE, letE, lit, proj follow the same pattern with tags 4-9)
```

### Key Design Choices of `ExprAt`:
1. **Pointer-Based DAG**: `p` is a 64-bit pointer. Sub-expressions (`ty`, `b`, `f`, `a`) are represented as pointers (`q`, `r`) to other blocks in the same arena (`ExprAt h q ty`). This naturally supports DAG sharing, avoiding exponential tree blowup.
2. **Fixed Layout**: Every node is a contiguous block of 64-bit words: `[tag, data_word, field_1, field_2, ...]`.
3. **Separation Logic Monotonicity**: The predicate `ExprAt h p e` is monotone under heap extension (`exprAt_mono`). If it holds in heap `h`, it holds in any larger heap `h'`, which is essential for reasoning about an append-only arena.
4. **Uniqueness**: The theorem `exprAt_unique` proves that a pointer `p` in heap `h` can only represent *one* unique `ConLeche.Expr`, ensuring memory safety and deterministic decoding.

---

## 3. The "Flow": Verified Refinement Pipeline

The architecture of `con-panqueque` is a chain of verified refinements, moving from high-level pure Lean down to executable C code.

```mermaid
graph TD
    A[con-leche Pure Lean Checker] -->|Specification| B[ConLeche.Expr + Pure Functions]
    B -->|Refinement Proof| C[Pancake Programs<br/>Flapjack Semantics]
    C -->|ExprAt / Separation Logic| D[Memory Arena Layout<br/>Tag + Data + Pointers]
    D -->|Flapjack Compiler| E[CakeML Pancake Compiler]
    E -->|Code Generation| F[x86-64 C Harness<br/>ffi_checker.c]

    style A fill:#e8f5e9,stroke:#2e7d32
    style C fill:#e1f5fe,stroke:#01579b
    style D fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style F fill:#f3e5f5,stroke:#6a1b9a
```

### Step-by-Step Flow:
1. **Pure Specification**: The target behavior is defined by `con-leche`'s pure Lean functions (e.g., substitution, definitional equality, type checking).
2. **Pancake Implementation**: Algorithms are written in Flapjack's Pancake DSL (e.g., `mkNode`, `tailN`, `while` loops with explicit clock bounds).
3. **Separation Logic Proof**: For every Pancake function, a theorem (e.g., `mkNode_spec`) proves that if the input memory satisfies `ExprAt h p e`, the execution terminates, returns the correct pointer, and the output memory satisfies `ExprAt h' p' e'`.
4. **Compilation**: Flapjack compiles the verified Pancake AST to CakeML, which is then compiled to an x86-64 binary.
5. **FFI Harness**: A minimal C harness (`ffi_checker.c`) maps the input NDJSON into the fixed memory arena and invokes the compiled checker.

---

## 4. Supporting Memory Representations

To fully represent `ConLeche.Expr`, `con-panqueque` also defines separation logic predicates for its components:

- **`NameAt`**: Represents `ConLeche.Name` as `[tag, hashData, prefix_ptr, payload_ptr]`. Tag 1 for `str`, Tag 2 for `num`, Tag 0 for `anonymous`.
- **`LevelAt` / `LevelsAt`**: Represents universe levels. `LevelsAt` is a linked list in the arena: `[head_level_ptr, next_list_ptr]`, terminated by `0` (null).
- **`LitAt`**: Represents literals as `[tag, value_ptr]`, where tag 0 is `natVal` and tag 1 is `strVal`.
- **`NatAt`**: Optimized for small naturals: an odd-tagged word `v = 2 * n + 1` (no pointer indirection needed for small indices).

---

## Summary Comparison: All Six Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts. | Self-contained, verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful to the real kernel, but proves theorems on a stripped-down model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq. | Allows writing and proving correct AST manipulations *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-labeled tokens/observations**: Untyped AST glued to a denotational domain. | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness. |
| **`lean-inductive-models`** | Translation validation of inductives to a fixed basis | **Official `Lean.Expr` everywhere**: No custom AST, but strict DAG-safe traversal. | **DAG memoization**: Linear-time traversal of exponentially-large trees; reduction to a 4-primitive basis. |
| **`con-panqueque`** | Verified compilation of a kernel checker to low-level code | **Inherited `ConLeche.Expr` + Separation Logic `ExprAt`**: Pure syntax mapped to memory blocks. | **Verified memory layout**: Proves

---

## Proved Theorems and Verification Status

*Analyzed at commit `73f2c16`. See [02-proved-theorems.md](02-proved-theorems.md) for the full report.*

### Headline Findings

1. **`exprAt_unique` (PROVED)** — `ConPanqueque/ExprRep.lean:233`: A pointer `p` in heap `h` represents at most one `ConLeche.Expr`. Proved by induction on the `ExprAt` derivation with component uniqueness lemmas.

2. **`exprAt_mono` (PROVED)** — `ConPanqueque/ExprRep.lean:89`: `ExprAt` is monotone under heap extension (`Sub h h'`), essential for the append-only arena invariant.

3. **`main_pipeline_prelude` (PROVED)** — `ConPanqueque/Start/Main4.lean:625`: The headline soundness theorem. If the emitted Pancake program `mainBody3` returns, then con-leche's frontend parses the input, con-leche's built-in prelude parses, and con-leche's **pure** checker accepts the input prepared with that prelude. Soundness direction only — no completeness.

4. **`main_pipeline_pool` (PROVED)** — `ConPanqueque/Start/PoolTop.lean:185`: Same conclusion for the parallel pool program, under the additional `ParallelAll` assumption about the C harness.

5. **No `sorry` in proofs** — A grep across all repository-owned Lean files finds zero `sorry`/`admit`/`axiom`/`Parameter`/`Conjecture` declarations in proofs. The only assumptions are `RuntimeAssumptions` (5 runtime hash functions, tested not proved) and `System.Platform.numBits = 64`.

6. **Submodules NOT initialized** — All three dependency directories (`deps/con-leche`, `deps/con-ron`, `deps/flapjack`) are **empty**. The repository cannot be built in its current state. Pinned commits: con-leche `e3f386af`, con-ron `bec27833`, flapjack `cbf9ed06`.

### Status Summary

| Aspect | Status |
|--------|--------|
| Memory layout uniqueness (`exprAt_unique`) | **PROVED** |
| Memory layout monotonicity (`exprAt_mono`) | **PROVED** |
| Sequential soundness (`main_pipeline_prelude`) | **PROVED** (under `RuntimeAssumptions`, 64-bit) |
| Parallel soundness (`main_pipeline_pool`) | **PROVED** (under `RuntimeAssumptions`, 64-bit, `ParallelAll`) |
| Completeness (con-leche accepts ⇒ port accepts) | **ABSENT** (not proved) |
| Equivalence with con-leche's cached checker | **ABSENT** (theorem reaches pure checker only) |
| `sorry`/`axiom` in proofs | **None found** |
| Build verification | **Not run** (submodules empty) |
