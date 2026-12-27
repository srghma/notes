Based on the analysis, the `lean4lean-model` repository is a **very small, focused project** that does **not** define its own expression or term grammars. Instead, it **consumes and builds upon** the `VExpr` syntax from the `lean4lean` repository.

---

## `lean4lean-model` Analysis

### Repository Structure
```
lean4lean-model/
├── Lean4LeanModel/
│   └── Consistency.lean    ← The only source file
├── Lean4LeanModel.lean
└── README.md
```

### What It Contains

The repository has a single file: `Lean4LeanModel/Consistency.lean`, which:

1. **Imports from `lean4lean`**:
   ```lean
   import Lean4Lean.Theory.Typing.Env
   import Mathlib.SetTheory.Cardinal.Regular
   ```

2. **Reuses `VExpr`** (from `lean4lean`'s metatheory):
   - Does **not** define a new `Expr` or `Term` type
   - Uses `VExpr` directly as the term syntax

3. **Defines a helper constant**:
   ```lean
   def VExpr.false : VExpr := .forallE (.sort .zero) (.bvar 0)
   ```
   This constructs the `VExpr` representing `∀ (p : Prop), p` (the environment-independent stand-in for `False`).

4. **States the consistency theorem**:
   ```lean
   theorem consistency (_ : OmegaInaccessibles.{u}) {env : VEnv} (_ : env.WF) (U : Nat) :
       ¬ ∃ e, env.HasType U [] e VExpr.false := by
     sorry
   ```

---

## Summary: Three Repositories Compared

| Repository | Purpose | Term Grammar |
| :--- | :--- | :--- |
| **`con-leche`** | Verified kernel with custom syntax | **`ConLeche.Expr`**: Custom, simplified, type-safe `fvar`, packed hash, no `mvar`/`mdata` |
| **`lean4lean`** | Lean 4 kernel reimplementation + metatheory | **`Lean.Expr`** (kernel) + **`VExpr`** (metatheory): Reuses official syntax for kernel, defines minimal syntax for proofs |
| **`lean4lean-model`** | Consistency-proof target for Lean's formalized type theory | **`VExpr`** (imported): No new grammar; intended to build a model on top of `lean4lean`'s metatheory |

---

## The Ecosystem

These three repositories form a **layered verification ecosystem**:

```mermaid
graph TB
    A[lean4lean-model] -->|imports| B[lean4lean]
    B -->|defines VExpr| C[Metatheory Layer]
    B -->|uses| D[Lean.Expr]
    D -->|official Lean 4| E[Lean 4 Standard Library]

    F[con-leche] -->|custom kernel| G[ConLeche.Expr]
    G -->|verified against| H[Set-theoretic Model]

    style A fill:#fff3e0,stroke:#e65100
    style B fill:#e1f5fe,stroke:#01579b
    style F fill:#e8f5e9,stroke:#2e7d32
```

- **`lean4lean`** provides the foundational metatheory (`VExpr`, `VEnv`, `HasType`)
- **`lean4lean-model`** states a consistency target over that metatheory, assuming large cardinals, but its proof is still `sorry`
- **`con-leche`** takes a different approach: it defines its own kernel syntax and verifies it against a set-theoretic model

The `lean4lean-model` repository is a **proof-of-concept scaffold** for using the metatheory from `lean4lean` without defining new term grammars; the model construction and foundational proof remain to be completed.

---

## Proved theorems and verification status

At commit `27fb3b6`, **`lean4lean-model` proves no theorem**: its only theorem, `Lean4LeanModel.consistency`, is explicitly `sorry` (`Lean4LeanModel/Consistency.lean:47-49`). `OmegaInaccessibles` is a hypothesis, not a proved large-cardinal result.

There is no semantic model construction yet, no separate model-based soundness theorem, and no completeness theorem. The target concerns the `VExpr`/`VEnv` type theory in `Lean4Lean.Theory`; it should not automatically be read as a consistency proof for the full Lean 4 kernel.

See [02-proved-theorems.md](02-proved-theorems.md) for the declaration-by-declaration status and dependency-revision note. Analysis is by source inspection; no build was run.
