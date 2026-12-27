Based on my analysis of the `metalean` repository, here is the comprehensive breakdown:

---

# Metalean: Expression Representation Analysis

## Overview

`metalean` is a **formal metatheory and executable checker development for an idealized type theory of Lean 4**. It proves subject reduction, injectivity, uniqueness of typing, normalization for well-typed terms, and consistency relative to an inaccessible-cardinal assumption. Fast checker acceptance/denotation results are proved, but no general sound-and-complete decision procedure for the fast checkers is claimed.

Unlike `con-leche` (which focuses on a hardened, executable kernel) or `lean-mini-kernel` (which is a naive educational tool), `metalean` is a **deep metatheoretic project**. It combines a heavily indexed syntax, domain-theoretic inversion, a separate logical-relation normalization development, and a ZFC set-theoretic consistency model.

**Key insight**: It uses a highly sophisticated, **heavily indexed `Expr` type** that makes environment lookups and variable scoping *total* operations, paired with a **two-tier checker architecture** (a slow "logical" checker for proofs, and a fast "accelerated" checker for execution).

---

## 1. The Core Syntax: Indexed, Total `Expr`

**Location:** `Metalean/Syntax/Expr.lean`

Instead of a simple `Expr` with separate `LocalContext` and `Environment` structures, `metalean` bakes the context and environment shape directly into the type of the expression:

```lean
/-- Core expressions. -/
inductive Expr (ζ : Sigs) (ℓ : Nat) : (n : Nat) → Type
  | var {n : Nat} (x : Var n) : Expr ζ ℓ n
  | sort {n : Nat} (l : Level ℓ) : Expr ζ ℓ n
  | const {n : Nat} {kind : ConstKind} {nlevels : Nat}
      (η : Head ζ (.const kind nlevels)) (ls : Fin nlevels → Level ℓ) : Expr ζ ℓ n
  | ind {n : Nat} {ι : IndSig}
      (η : Head ζ (.inductive ι)) (s : Fin ι.nsorts) ... : Expr ζ ℓ n
  | ctor {n : Nat} {ι : IndSig}
      (η : Head ζ (.inductive ι)) (s : Fin ι.nsorts) (c : Fin (ι.nctors s)) ... : Expr ζ ℓ n
  | recr {n : Nat} {ι : IndSig} ... : Expr ζ ℓ n
  -- ... (quot, app, lam, forallE, letE)
```

### Key Design Choices:
1. **`ζ : Sigs` (Environment Shape)**: A snoc-list describing the "skeletal shape" of the environment. It encodes *exactly* what kind of declaration is at each index (e.g., "the 7th entry is an inductive type with 2 sorts, and we are referencing its 3rd constructor"). This makes environment lookups **completely total operations**—no `Option` types or out-of-bounds errors are possible at the type level.
2. **`ℓ : Nat` (Universe Scope)**: The maximum universe level, ensuring universe variables are well-scoped.
3. **`n : Nat` (Local Context Size)**: The size of the local context, ensuring de Bruijn indices are well-scoped.
4. **Functoriality**: The type is automatically derived as a `CategoryTheory.Functor` in `ζ`, `ℓ`, and `n`. This provides built-in, proven-correct operations for:
   - **Weakening** (extending the environment, `ζ`)
   - **Universe Instantiation** (substituting levels, `ℓ`)
   - **Renaming** (shifting de Bruijn indices, `n`)
5. **Saturated Primitives**: Inductive type formers, constructors, and eliminators are primitive term formers that carry their subterms directly, rather than being built via `app` nodes. This subtly supports η-expansion in more cases.

---

## 2. The Two-Tier Checker Architecture

To bridge the gap between metatheoretic elegance and practical performance, `metalean` employs two distinct checkers:

### A. The "Logical" Checker (Slow)
**Location:** `Metalean/Checker/Slow/Infer.lean`
- **Representation**: Uses the exact same `Expr ζ ℓ n` type as the metatheory.
- **Purpose**: Directly tied to the metatheoretic proofs. It is extremely slow because it manipulates the highly structured, functorial AST with no performance optimizations.
- **Role**: Serves as the "golden reference" for soundness proofs.

### B. Fast Checkers (Accelerated)
**Locations:** `Metalean/Checker/SafeFast/` and `Metalean/Checker/UnsafeFast/`
- **Representation**: Uses optimized, flat data structures (`FExpr`, `FCtx`, `FEnv`) with packed data words, caching, and hash-consing.
- **Acceleration**: `Metalean/Checker/Acceleration/` contains optimized reduction-rule support.
- **Role**: Executable checkers with acceptance/denotation results relating fast environments to formal environments. These are not, by themselves, general completeness proofs for the fast checkers.

---

## 3. Metatheoretic Results: Domain Theory, Normalization, and ZFC

**Locations:** `Metalean/Injectivity/`, `Metalean/Normalisation/`, `Metalean/SetSemantics/`, and `Metalean/SetTheory/`

The current development has three related but distinct parts:

1. **Domain-theoretic inversion (`Injectivity/`)**: an `OmegaCompletePartialOrder` (ω-CPO) `Layer` and related domain constructions support subject reduction, injectivity of type constructors, and uniqueness of typing. The domain model is used for inversion; it is not a claim that Lean's full type theory is normalizing.

2. **Normalization (`Normalisation/`)**: a separate logical-relation development proves that well-typed open terms have normal forms (`Normalisation.normalisation`), that definitionally equal terms have a unique common normal form (`Defeq.normalises`), and that definitional equality reduces to normal-form equality (`Reification.defeq_iff`).

3. **Set-theoretic consistency (`SetSemantics/` and `SetTheory/`)**:
   - The model is built in ZFC using Grothendieck universes from an assumed ω-sequence of inaccessible cardinals (`SetTheory/Cardinal/Inaccessible.lean:48`).
   - `ClassicalEnv.E` contains `propext`, `Quot.sound`, and `Classical.choice` as typed environment entries, not as additional Lean-level axiom declarations.
   - `Metalean.consistency` (`SetSemantics/Consistency.lean:28`) proves `E.Con` for well-formed, axiom-free extensions of that initial environment. Here `E.Con` means that not every closed type has a closed inhabitant; it is a relative consistency result, not an absolute ZFC-only proof.

---

## 4. Summary Comparison: All Eight Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts. | Self-contained, verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful to the real kernel, but proves theorems on a stripped-down model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq. | Allows writing and proving correct AST manipulations *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-labeled tokens/observations**: Untyped AST glued to a denotational domain. | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness. |
| **`lean-inductive-models`** | Translation validation of inductives to a fixed basis | **Official `Lean.Expr` everywhere**: No custom AST, but strict DAG-safe traversal. | **DAG memoization**: Linear-time traversal of exponentially-large trees; reduction to a 4-primitive basis. |
| **`con-panqueque`** | Verified compilation of a kernel checker to low-level code | **Inherited `ConLeche.Expr` + Separation Logic `ExprAt`**: Pure syntax mapped to memory blocks. | **Verified memory layout**: Proves that low-level Pancake pointer manipulation correctly implements pure syntax. |
| **`lean-mini-kernel`** | Educational, minimal implementation of the Lean 4 kernel | **Custom, naive `Expr`**: Pure de Bruijn, no `fvar`/`mvar`, no optimizations. | Radical simplicity: strips away all performance and elaboration features to expose bare-bones CIC. |
| **`Canonical-min`** | Automated reasoning / Unification | **Mutable `MVar` + ES Blocks**: Graph-based, backtracking search. | **Continuation Monad**: Converts type checking into a non-deterministic constraint solver. |
| **`metalean`** | **Deep metatheoretic verification of Lean's type theory** | **Heavily Indexed `Expr (ζ, ℓ, n)`**: Environment shape and scoping baked into the type. | **Total lookups & functoriality**; domain-theoretic inversion plus a separate logical-relation normalization development. |

---

## Conclusion

`metalean` represents the **cutting edge of formal metatheory** for Lean 4.

While projects like `con-leche` focus on the *engineering* of a verified kernel, `metalean` focuses on the *mathematics* of the type theory itself. Its heavily indexed `Expr` type is a masterpiece of dependent typing, eliminating entire classes of runtime errors (out-of-bounds, ill-scoped variables) by making them unrepresentable at the type level.

By combining this rigorous syntax with **domain theory** (to handle non-normalization) and **ZFC with inaccessible cardinals** (to prove consistency), `metalean` provides the most comprehensive foundational account of Lean's type theory to date, bridging the gap between abstract mathematical models and a verified, executable typechecker.

---

## Proved Theorems and Verification Status

Analyzed at commit `a7b6883` (source inspection only; no builds run). Full details in [02-proved-theorems.md](02-proved-theorems.md). The theorem list there is **non-exhaustive**.

**Key findings:**

1. **Zero `sorry`/`admit`** across all 240 files under `Metalean/`. Exactly **one axiom** in the entire repository: `Cardinal.exists_inaccessibles` (`Metalean/SetTheory/Cardinal/Inaccessible.lean:48`), asserting an ω-sequence of inaccessible cardinals for the set-theoretic model.
2. **Subject reduction for weak-head reduction** is proved (`Metalean/SubjectReduction.lean`, `WHRed.defeq` / `WHRedS.defeq`), covering beta, zeta, delta, proj, iota, and quotient reduction rules.
3. **Injectivity and uniqueness of typing** are proved via a domain-theoretic ω-CPO model (`Metalean/Injectivity/Inversion.lean`): `TypeEq.sort_inj`, `TypeEq.forallE_inj`, `TypeEq.ind_inj`, `TypeEq.quot_inj`, and `Defeq.uniqTy` (if `e : t₁` and `e : t₂` then `t₁ ≡ t₂ typ`).
4. **Normalisation** for well-typed open terms is proved via a logical relation (`Metalean/Normalisation/Fundamental.lean:294`), with `Defeq.normalises` giving unique common normal forms and `Reification.defeq_iff` reducing definitional equality to normal-form equality.
5. **Consistency** is proved relative to the inaccessible-cardinal axiom: `Metalean.consistency` (`Metalean/SetSemantics/Consistency.lean:28`) shows any axiom-free extension of the initial `ClassicalEnv.E` (which contains `propext`, `Quot.sound`, `Classical.choice` as typed entries) is consistent (`E.Con`).
6. **Fast checker acceptance theorem**: the UnsafeFast checker's `check` function (`Metalean/Checker/UnsafeFast/Loader.lean:230-249`) returns a proof that accepted environments denote well-formed formal environments (`FEnv.Denotes`).
