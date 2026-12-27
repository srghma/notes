Based on my analysis of the `lean-mini-kernel` repository, here is the comprehensive breakdown:

---

# Lean Mini-Kernel: Expression Representation Analysis

## Overview

`lean-mini-kernel` occupies a unique niche: it is **not** a verified kernel, a metatheory formalization, a translation validator, or a low-level compiler port.

It is a **minimal, self-contained, educational implementation** of the Lean 4 type checker kernel, written in Lean 4. Its explicit goal is radical simplicity for learning and tinkering, not performance, completeness, or formal verification.

**Key insight**: It defines its own **from-scratch, naive `Expr`** datatype, deliberately stripping away every performance optimization and elaboration feature found in the official kernel.

---

## 1. The Core Syntax: Custom, Naive `Expr`

**Location:** `MiniKernel/Types.lean`

Unlike `lean4lean` (which reuses `Lean.Expr` for the kernel) or `con-leche` (which builds a hardened, verification-optimized `Expr` with packed data words), `lean-mini-kernel` defines a bare-bones AST:

```lean
inductive Name where
  | anonymous : Name
  | str (pre : Name) (str : String)
  | num (pre : Name) (i : Nat)

inductive Level
  | zero : Level
  | succ : Level → Level
  | max : Level → Level → Level
  | imax : Level → Level → Level
  | param : Name → Level

inductive Expr
  | const : Name → List Level → Expr
  | bvar : Nat → Expr
  | app : Expr → Expr → Expr
  | lam : Name → (type body : Expr) → Expr
  | forall : Name → (type body : Expr) → Expr
  | natLit : Nat → Expr
  | strLit : String → Expr
  | sort : Level → Expr
  | proj : Name → (idx : Nat) → (e : Expr) → Expr
  | let : Name → (type value body : Expr) → Expr
```

### Key Design Choices (The "Anti-Optimizations")
1. **Pure de Bruijn indices**: No locally nameless representation. Bound variables are always de Bruijn indices. There is no separate `LocalContext`; the context is managed purely by shifting indices.
2. **No `fvar` or `mvar`**: Free variables and metavariables are completely absent. The kernel only processes closed terms or terms where the local context is managed via de Bruijn shifting.
3. **No metadata**: No `mdata` constructor. Annotations are stripped.
4. **Simplified binders**: `lam` and `forall` carry a `Name` (only for printing/debugging), but **no `BinderInfo`** (implicit/strictImplicit/etc.).
5. **No performance optimizations**: No expression caching, no hash-consing, no DAG sharing. Every substitution creates a fresh tree. This makes the code trivial to read but means it **cannot check real-world Lean proofs** that depend on the standard library (it would run out of memory/time).

---

## 2. What's Intentionally Missing

To keep the codebase tiny (the core logic is essentially one file), the project deliberately omits:
- **Mutual inductives**
- **Nested inductives**
- **String literal reduction** (the constructor exists, but no reduction rules)
- **Large `Nat` literal reduction** (literals > 10 cause the input to be declined)
- **Lazy unfolding** (reduction hints like `reducible`/`irreducible`); this causes incompleteness with large elimination of `Acc`, where proof irrelevance only helps before reduction.

---

## 3. Deliberately Omitted Checks (Soundness Trade-offs)

Some checks that the official Lean kernel performs are intentionally omitted to explore what is *actually* necessary for soundness on this restricted fragment:

- **Proof irrelevance**: The kernel does not verify that the compared terms actually have `Prop` type. It only checks whether the inferred types are definitionally equal to each other.
- **Projection type-checking**: The kernel does not fully verify that the major premise has the expected inductive type.

> *"If you can construct a soundness exploit (a proof of `False` or a type error that slips through) that relies on one of these omitted checks, I'd love to hear about it!"* — README.md

---

## 4. The "Flow": Index-Based Parsing to Pure Checking

```mermaid
graph LR
    A[lean4export NDJSON] -->|Parser.lean| B[Index Resolution]
    B -->|Resolves Nat indices| C[MiniKernel.Expr AST]
    C -->|Kernel.lean| D[whnf / inferType / isDefEq]
    D -->|LEnvM Monad| E[Environment + Declarations]

    style A fill:#fff9c4,stroke:#f57f17
    style C fill:#e1f5fe,stroke:#01579b
    style D fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### Step-by-Step:
1. **Parser (`Parser.lean`)**: Reads a `.ndjson` export file. It uses an **index-based resolution approach** (similar to `ConLeche.Frontend.ExprRec`). JSON objects contain indices into arrays of names, levels, and expressions. The parser resolves these indices into the custom `MiniKernel.Expr` AST.
2. **Kernel (`Kernel.lean`)**: A single-file, pure functional type checker implementing:
   - `whnf`: Weak Head Normal Form reduction (beta, iota, delta, zeta).
3. **Execution**: The binary reads the NDJSON, parses it into `Declaration`s, and type-checks them sequentially against the growing `Environment` (a `Std.HashMap` of `ConstantInfo`).

---

## Summary Comparison: All Seven Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts. | Self-contained, verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful to the real kernel, but proves theorems on a stripped-down model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq. | Allows writing and proving correct AST manipulations *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-labeled tokens/observations**: Untyped AST glued to a denotational domain. | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness. |
| **`lean-inductive-models`** | Translation validation of inductives to a fixed basis | **Official `Lean.Expr` everywhere**: No custom AST, but strict DAG-safe traversal. | **DAG memoization**: Linear-time traversal of exponentially-large trees; reduction to a 4-primitive basis. |
| **`con-panqueque`** | Verified compilation of a kernel checker to low-level code | **Inherited `ConLeche.Expr` + Separation Logic `ExprAt`**: Pure syntax mapped to memory blocks. | **Verified memory layout**: Proves that low-level Pancake pointer manipulation correctly implements pure `ConLeche.Expr` semantics. |
| **`lean-mini-kernel`** | Educational, minimal implementation of the Lean 4 kernel | **Custom, naive `Expr`**: Pure de Bruijn, no `fvar`/`mvar`, no optimizations, no metadata. | **Radical simplicity**: Strips away all performance and elaboration features to expose the bare bones of CIC type checking in a single file. |

---

## Conclusion

`lean-mini-kernel` represents the **pedagogical extreme** of the Lean kernel ecosystem.

While `con-leche` and `con-panqueque` are about *verifying* a kernel, and `lean-inductive-models` is about *validating translations*, `lean-mini-kernel` is about *understanding* the kernel. It achieves this by ruthlessly cutting out everything that isn't strictly necessary for a basic type checker: no sharing, no metavariables, no complex inductive features, and no performance tricks. Its soundness on even a restricted fragment is not proved, and the omitted checks are explicit risks.

It is a "toy" kernel in the best sense of the word: small enough to read and comprehend in an afternoon, yet faithful to the core mechanics of Lean's Calculus of Inductive Constructions.

---

## Proved theorems and verification status

**Commit analyzed:** `3a88e8c` ("Reject undeclared universe level parameters"). Source inspection only; no builds were run.

**Headline finding:** `lean-mini-kernel` contains **no formal proofs about the type checker itself** — no soundness, type safety, subject reduction, normalization, or completeness theorems. The kernel logic in `MiniKernel/Kernel.lean` (850 lines) is entirely `partial def` executable code with zero accompanying theorems. The **only formal proofs** in the repository are in `MiniKernel/LevelProofs.lean`, and they concern **universe level inequality only**:

1. **`Level.le_correct`** (LevelProofs.lean:173) — **PROVED**: soundness of the level comparison procedure: if `l1.le l2 balance = true` then `l1.eval ctx ≤ l2.eval ctx + balance`.
2. **`Level.le_incompleteness`** (LevelProofs.lean:246) — **PROVED (negative)**: an explicit counterexample showing `Level.le` is **incomplete**.
3. **`Level.eval_mono`** (LevelProofs.lean:148), **`Level.simplify_correct`** (line 158), **`Level.mkIMax_correct`** (line 152), **`Level.elimIMax_correct`** (line 155) — **PROVED**: semantic correctness of level evaluation helpers.
4. **`Level.le_complete`** (LevelProofs.lean:433-474) — **ASSUMED/abandoned**: the attempted completeness proof is entirely commented out and contains 5 `sorry` placeholders. No `sorry`/`axiom` exists in active code.
5. **README caveats verified**: Both "deliberately omitted checks" (proof irrelevance without `Prop` verification; projection type-checking without full major-premise verification) and "intentionally missing" features (mutual/nested inductives, string literals, large `Nat` literals, lazy unfolding) are **accurate** per source inspection. These omitted checks represent genuine, un-analyzed soundness risks.

There is **no repository-owned formal theorem development** about kernel soundness, type safety, or completeness. The README's claim that the kernel "should be sound" is an intended property, not a proved one. See [02-proved-theorems.md](./02-proved-theorems.md) for the full status table and analysis.
