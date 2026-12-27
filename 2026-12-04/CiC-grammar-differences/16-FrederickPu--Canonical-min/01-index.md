Based on my analysis of the `Canonical-min` repository, here is the comprehensive breakdown:

---

# Canonical-min: Expression Representation Analysis

## Overview

`Canonical-min` is fundamentally different from all previous projects. It is **not** a kernel checker, a metatheory formalization, or a compiler port.

It **claims to be a sound and complete solver for type inhabitation and unification in dependent type theory**, but the current repository contains no formal correctness proofs and its README's 185-line description does not match the current code. It serves as a simplified reference implementation for the algorithm behind [Canonical](https://github.com/chasenorman/Canonical), using a **continuation monad** to convert a standard type checker into a constraint solver that searches for missing terms (metavariables).

**Key insight**: It does not use a traditional inductive `Expr` tree. Instead, it uses a **mutable, block-based representation** centered around **Metavariables (`MVar`)** and an **Explicit Substitution (ES)** bank, allowing for efficient higher-order unification and backtracking search.

---

## 1. The Core Syntax: Block-Based Metavariables

**Location:** `CanonicalMin/Data.lean`

Unlike the static, immutable trees of `Lean.Expr` or `ConLeche.Expr`, `Canonical-min` defines a mutable, graph-like structure designed for search and unification.

### A. The Metavariable (`MVar`)
The core unit of computation is not a term, but a **Metavariable**:

```lean
structure MVar where
  id: Nat
  lctx: List TypeMVar      -- Local context: valid de Bruijn/index pairs
  preferredNames : Array String
```

An `MVar` is essentially a "hole" in the term that can be filled later. Its `lctx` tracks the local binding structure, ensuring that any term assigned to it respects the correct de Bruijn indices.

### B. The Assignment
When an `MVar` is solved, it is assigned an `Assignment`:

```lean
structure Assignment where
  debruijn: Nat            -- Which block in the ES contains the head?
  index: Nat               -- Which variable/term in that block is the head?
  args: Array MVar         -- The spine of arguments
```

This decomposition separates the **head symbol** (identified by `debruijn` and `index`) from its **arguments** (`args`). This is distinct from WHNF because the head can be a reducible expression, not just a variable or constant.

### C. The Explicit Substitution (ES) Bank
To resolve heads efficiently, the system maintains a **bank of head variables and terms** called the Explicit Substitution:

```lean
inductive Block where
  | vars: Nat → Option Types → Block   -- A block of fresh variables
  | terms: Terms → Block               -- A block of computed terms

structure Term where
  mvar: MVar
  es: List Block                       -- The ES linked list
```

*   **Why Blocks?** Instead of a long linked list of individual variables (standard de Bruijn), variables are grouped into **blocks**. An `MVar`'s `debruijn` field points to a *block* in the ES, and `index` points to the specific variable within that block. This improves access times and persistence.
*   **Persistence:** The ES is a linked list (`List Block`) to support persistent updates during backtracking.

---

## 2. The Innovation: Continuation Monad for Search

**Location:** `CanonicalMin/Monad.lean` & `Checker.lean`

The most distinctive feature of `Canonical-min` is how it handles unassigned metavariables. In a standard type checker, encountering an unassigned `MVar` would be an error. Here, it becomes a **search opportunity**.

### The Continuation Trick
The system uses a **Continuation Monad** (`ContT`) to pause computation when it hits an unassigned `MVar`:

```lean
/-- If the metavariable is assigned, invoke the callback.
    Otherwise, sequester the callback as a Constraint. -/
partial def MVar.assignment (m : MVar) (rigid : ConstraintM Bool) : SearchM Assignment := do
  (← read)[m.id]!.getDM fun k (n, l) => return ((), n, l.push {
    continuation := constraint (do k (← m.assignment rigid)) n,
    stuck := m,
    rigid
  })
```

1.  **Stuck Constraint**: If `m` is unassigned, the current computation (the continuation `k`) is wrapped into a `Constraint` object and stored in the state.
2.  **Backtracking**: The search engine (`Search.lean`) later picks an unassigned `MVar`, computes its **domain** (valid head assignments), and tries each one.
3.  **Resumption**: When an assignment is made, the stored constraints are re-evaluated. If they succeed, the search continues; if they fail, the system backtracks.

This converts a deterministic type checker into a **non-deterministic constraint solver** capable of proving theorems by searching for inhabitants.

---

## 3. The "Flow": Search and Unification

```mermaid
graph TD
    A[Goal: Inhabit Type T] -->|Create Root MVar| B(Search Engine)
    B -->|Select MVar| C{Assigned?}
    C -->|Yes| D[Continue Computation]
    C -->|No| E[Compute Domain]
    E -->|Try Head Assignment| F[Update ES & Args]
    F -->|Resume Constraints| G{Success?}
    G -->|Yes| H[Next MVar]
    G -->|No| I[Backtrack]
    H --> C

    style B fill:#e1f5fe,stroke:#01579b
    style E fill:#fff3e0,stroke:#e65100
    style I fill:#ffebee,stroke:#c62828
```

### Step-by-Step:
1.  **Initialization**: A root `MVar` is created for the goal type.
2.  **Selection**: The `next` heuristic selects the "most constrained" unassigned `MVar` (prioritizing those with rigid equations).
3.  **Domain Calculation**: `MVar.domain` computes all valid head symbols from the current ES blocks that match the expected type.
4.  **Assignment & Constraint Generation**: For each candidate head, the `MVar` is assigned. This triggers the resumption of all paused constraints.
5.  **Recursion**: If all constraints are satisfied, the search moves to the next unassigned `MVar`. If not, it backtracks.

---

## 4. Comparison with Other Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Static, packed, type-safe `fvar`. | Verification-optimized kernel syntax. |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory). | Faithful kernel, simplified proof model. |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term`**: Mirror of Rocq AST inside Rocq. | Certified AST manipulation *inside* the prover. |
| **`domain-semantics-lean`** | Prove deep metatheorems | **Minimal `Term` + Labeled `Shape`**: Syntax glued to semantics. | Labels in domain avoid logical relations. |
| **`lean-inductive-models`** | Translation validation | **Official `Lean.Expr`**: DAG-safe traversal. | Reduction to a fixed basis via DAG memoization. |
| **`con-panqueque`** | Verified compilation to low-level code | **Inherited `ConLeche.Expr` + `ExprAt`**: Separation logic. | Verified memory layout for pure syntax. |
| **`lean-mini-kernel`** | Educational, minimal kernel | **Custom, naive `Expr`**: Pure de Bruijn, no optimizations. | Radical simplicity for learning. |
| **`Canonical-min`** | **Automated reasoning / Unification** | **Mutable `MVar` + ES Blocks**: Graph-based, backtracking. | **Continuation Monad**: Converts type checking into search. |

---

## Conclusion

`Canonical-min` represents the **automated reasoning end** of the spectrum.

While `con-leche` and `lean-mini-kernel` are about *checking* given terms, `Canonical-min` is about *finding* them. It achieves this by abandoning the traditional immutable AST in favor of a **mutable, constraint-driven architecture** where terms are built incrementally through unification. Its use of the continuation monad to handle "stuck" computations is an elegant functional programming technique that turns a simple type checker into a search implementation for small fragments of dependent type theory. This is an implementation technique, not a verified sound-and-complete theorem prover.

---

## Proved theorems and verification status

Analysis of clone at HEAD `f893c75` (source inspection only; **no build or kernel check was run**). Full details: [02-proved-theorems.md](./02-proved-theorems.md).

1. **No formal correctness proofs of the solver exist.** The repository contains **zero `theorem`/`lemma` declarations** and no declaration-level `sorry`/`axiom`. The README's "sound and complete solver" claim (README.md:3) is unsupported by any formalization; additionally, the tactic's debug branch explicitly admits goals (`CanonicalMin.lean:132`).
2. **The solver is largely `partial def`/`unsafe`.** Thirteen definitions are explicitly `partial def` (including `Term.apply`, `Term.eq`, `check`, and `dfs`), and the `canonical_min` tactic at `CanonicalMin.lean:119` is `unsafe`; these carry no termination proof. `iddfs` is a plain `def` at `Search.lean:162`, not one of the 13. The tactic's debug branch also calls `Elab.admitGoal goal` (`CanonicalMin.lean:132`).
3. **Only implementation + examples.** The proof-shaped artifacts are `Test.lean:3` (`example : A → A := by canonical_min`) and 31 benchmark `def`s in `DTTBench-lean/` with `by canonical_min` bodies — solver *outputs*, not theorems about the solver; `DTTBench-lean/` is not even a declared lake library, so it is outside the default build.
4. **Explicit unverified assumptions in comments:** equal arity of compared terms (`CanonicalMin/Checker.lean:66,121`), array-index bounds safety (`Checker.lean:85`), no termination proof (`Checker.lean:65`), and an informal completeness condition on the `next` heuristic (`CanonicalMin/Search.lean:92-94`).
5. **Metatheory absent:** no formal object-language semantics, no soundness/completeness/normalization/subject-reduction statements, and no semantic model — solver correctness is not even statable within the repo.
6. **Minor discrepancy:** README's "185 lines of Lean" does not match HEAD (759 lines across `CanonicalMin/` + `CanonicalMin.lean`).
