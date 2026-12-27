Based on my analysis of the `lean-inductive-models` repository, here is the comprehensive breakdown:

---

# Lean Inductive Models: Expression Representation Analysis

## Overview

`lean-inductive-models` takes a fundamentally different approach from the other projects. It is **not** a verified kernel (`ConLeche`), a kernel reimplementation (`lean4lean`), a plugin framework (`MetaRocq`), or a pure metatheory formalization (`domain-semantics-lean`).

Instead, it is a **translation validation tool** that reduces arbitrary user-defined Lean inductives into an extensional type system with a small, hard-coded inductive basis. It operates as an NDJSON-to-NDJSON filter on Lean kernel exports.

**Key insight**: It does **not** define its own `Expr`, `Term`, or `AST` datatype. It uses Lean's official `Lean.Expr` throughout the entire pipeline.

---

## 1. The Expression Representation: Official `Lean.Expr`

**Location:** Imported directly from Lean's standard library (`import Lean`).

Unlike `ConLeche` (which defines a custom kernel `Expr`) or `lean4lean` (which uses `Lean.Expr` for the kernel but defines `VExpr` for metatheory), `lean-inductive-models` uses the standard `Lean.Expr` **everywhere**:

```lean
-- From Lean.Expr (used directly throughout)
inductive Expr where
  | bvar (deBruijnIndex : Nat)
  | fvar (fvarId : FVarId)
  | mvar (mvarId : MVarId)
  | sort (u : Level)
  | const (declName : Name) (us : List Level)
  | app (fn arg : Expr)
  | lam (binderName : Name) (binderType : Expr) (body : Expr) (binderInfo : BinderInfo)
  | forallE (binderName : Name) (binderType : Expr) (body : Expr) (binderInfo : BinderInfo)
  | letE (declName : Name) (type : Expr) (value : Expr) (body : Expr) (nondep : Bool)
  | lit (l : Literal)
  | mdata (data : MData) (expr : Expr)
  | proj (typeName : Name) (idx : Nat) (struct : Expr)
```

**Why no custom AST?**
- The tool is a **filter**, not a kernel. It reads Lean declarations, transforms them, and writes them back.
- The generated models are ordinary Lean definitions that must type-check in Lean's kernel, so they must use Lean's native expression format.
- There is no need for a separate metatheory layer because the tool does not prove theorems *about* the syntax—it generates Lean code that Lean's kernel checks.

---

## 2. The Critical Innovation: DAG-Safe Traversal (`ExprDag.lean`)

**Location:** `src/InductiveModels/ExprDag.lean`

The most distinctive technical contribution is not a new AST, but a **disciplined approach to traversing `Lean.Expr`** that respects its DAG structure.

### The Problem
`Lean.Expr` is a **DAG** (Directed Acyclic Graph), not a tree. A subterm that appears twice is one object with two parents. A naive tree traversal that visits each path independently can have exponential blowup:

> *"A term of a few hundred nodes can have 2^60 paths... `EulerMeanVariationalInverse.StrongMeanEvolution` in the Lean Kernel Arena's `navier-stokes-euler` export is a structure whose constructor type is 1,481 nodes as a DAG and 188,635,673 as a tree, and one unmemoized rebuild of it cost more memory than the host had."*

### The Solution
Every traversal in `lean-inductive-models` is **memoized** on the expression node (and binder depth, where relevant):

```lean
/-- The memo key: an expression by structure, binder names included. -/
abbrev Key := ExprStructEq

/-- A memo from expression nodes to answers. -/
abbrev Memo (α : Type) := Std.HashMap Key α

/-- Look `e` up in a memo held in the state of `m`, and compute and record the
answer on a miss. -/
@[inline] def memo [Monad m] [MonadStateOf (Memo α) m] (e : Expr) (k : Unit → m α) : m α := do
  if let some r := (← get)[(e : Key)]? then return r
  let r ← k ()
  modify fun t => t.insert e r
  return r
```

**The rule**: *"A recursion over `Expr` either is one of the walks below, or is one of Lean's own walks that is memoized, or recurses only along a spine and never into two children of the same node."*

This ensures all operations are **linear in the DAG size**, not exponential in the tree size.

---

## 3. The Fixed Inductive Basis

**Location:** `src/InductiveModels/Simple/Basis.lean`

The tool reduces arbitrary inductives to a **small, hard-coded basis** of 4-5 primitives:

```lean
/-- The complete trusted basis, by principal name. -/
def basis : List Name := [`Eq, `PSigma', `Nat, `PUnit, `Quot]

/-- The ordinary inductive subset. -/
def inductiveBasis : List Name := [`Eq, `PSigma', `Nat, `PUnit]
```

### The Basis Members

1. **`Eq`**: Propositional equality (used for congruence proofs)
2. **`PSigma'`**: A tight dependent pair `Σ' (a : α) (β : α → Sort v)` with result universe `Sort (max u v)` (not `Sort (max 1 (max u v))` like Lean's `PSigma`)
3. **`Nat`**: Natural numbers with `zero` and `succ`
4. **`PUnit`**: The unit type at any universe `Sort u`
5. **`Quot`**: Lean's kernel-special quotient type (for deriving `funext` via `Quot.sound`)

### What's NOT in the Basis

- **`False`** is **derived** as Church encoding `∀ p : Prop, p`
- **`Acc`** (accessibility for well-founded recursion) is **derived** by the graph arm
- **`Nonempty`** is **derived** via `Classical.choice`

The basis is the **exemption that makes the construction well-founded**: generated models can use these primitives without modelling them.

---

## 4. The Three-Layer Construction Pipeline

The tool reduces inductives in three stages, each in a separate module:

```mermaid
graph TD
    A[Nested Inductive<br/>e.g., Tree with nested Vec] -->|Model.lean| B[Mutual Block<br/>one member per nested occurrence]
    B -->|Mutual.lean| C[Single Inductive<br/>remove mutuality]
    C -->|Simple.lean| D[Basis Primitives<br/>Eq, PSigma', Nat, PUnit]

    style A fill:#fff3e0,stroke:#e65100
    style B fill:#e1f5fe,stroke:#01579b
    style C fill:#e8f5e9,stroke:#2e7d32
    style D fill:#f3e5f5,stroke:#6a1b9a
```

### Layer 1: `Model.lean` (Nested → Mutual)
**Purpose**: Handles nested inductives (where a constructor's field mentions the inductive inside another type constructor, e.g., `Tree.node : List Tree → Tree`).

**Strategy**: Introduce a mutual block with one extra member per nested occurrence. For `Tree` with nested `List Tree`, emit:
- `Tree._model.self` (the carrier)
- `Tree._model.List` (the mimic for `List Tree`)
- `pack`/`unpack` pairs with round-trip theorems
- Recursors with all ι rules as theorems

### Layer 2: `Mutual.lean` (Mutual → Single)
**Purpose**: Removes mutuality from plain mutual inductives (e.g., `Even`/`Odd`).

**Strategy**: Encode the mutual block as a single inductive with a tag (e.g., `EvenOdd : Bool → Type`) where the tag selects which member.

### Layer 3: `Simple.lean` (Single → Basis)
**Purpose**: Reduces a single inductive to the fixed basis.

**Strategy**: Multiple "arms" depending on the inductive's shape:
- **Church arm**: For simple, non-recursive inductives (Church encoding)
- **Graph arm**: For recursive inductives (carrier + graph relation)
- **Erasure arm**: For inductives where recursive positions can be erased
- **Tight arm**: For single-constructor inductives (direct pair encoding)

The current `Simple/` directory also contains `ArmTree`, `ArmTuple`, `ArmCarve`, `ArmRecovery`, `ArmRelationalCarve`, and `ArmEmpty`, along with supporting `Direct`, `Chain`, `Box`, and `Site` modules. Thus the four bullets above are representative, not a complete list of the current encoding routes; see [02-proved-theorems.md](02-proved-theorems.md) for the verification boundary.

---

## 5. The "Arms": Multiple Encoding Strategies

**Location:** `src/InductiveModels/Simple/`

For simple (non-nested, non-mutual) inductives, the tool selects an encoding strategy based on the inductive's structure:

### A. Church Encoding (`Church.lean`)
**For**: Non-recursive inductives (e.g., `Bool`, `Option`)

```lean
-- Bool becomes ∀ (α : Sort u), α → α → α
def Bool_model : Sort u → Sort u := fun α => α → α → α
```

### B. Graph Encoding (`Graph.lean`)
**For**: Recursive inductives (e.g., `Nat`, `List`)

```lean
-- Nat becomes a carrier type + graph relation
def Nat_model_carrier : Type := ...
def Nat_model_graph : Nat_model_carrier → Nat_model_carrier → Prop := ...
```

The carrier is built from `PSigma'` and `Nat` (tags), and the graph relation captures the constructor structure.

### C. Erasure (`Erasure.lean`)
**For**: Inductives where recursive positions can be replaced with a skeleton

```lean
-- If recursive fields are "bare" (no binders), erase them to a skeleton type
def eraseCtorTy (tname skelN : Name) (us : List Level) (np : Nat) (e : Expr) : Expr := ...
```

### D. Tight Encoding (`Tight.lean`)
**For**: Single-constructor inductives (e.g., structures)

```lean
-- A single-constructor inductive becomes a tight pair
def Tight_model : PSigma' α β
```

---

## 6. The Export Format: Index-Based Records

**Location:** `src/InductiveModels/Format/Types.lean`

When parsing the NDJSON export, the tool uses index-based records (similar to `ConLeche.Frontend.ExprRec`):

```lean
/-- One constructor, as the export declares it. -/
structure ECtor where
  name : Name
  levelParams : List Name
  type : Expr
  cidx : Nat
  numParams : Nat
  numFields : Nat
  induct : Name
  isUnsafe : Bool

/-- One member of an inductive block. -/
structure EIndType where
  name : Name
  levelParams : List Name
  type : Expr
  all : List Name
  ctors : List Name
  numParams : Nat
  numIndices : Nat
  numNested : Nat
  isRec : Bool
  isReflexive : Bool
  isUnsafe : Bool
```

These records mirror the `lean4export` NDJSON schema exactly, retaining fields like `binderInfo` and `nondep` that the generator may discard.

---

## 7. The "Flow": From Input to Output

```mermaid
graph LR
    A[lean4export NDJSON] -->|Parse| B[EDecl records<br/>index-based, faithful to stream]
    B -->|DAG-safe traversal| C[Plan & analyze<br/>detect nesting, mutuality]
    C -->|Route selection| D{Which arm?}
    D -->|Nested| E[Model.lean<br/>emit mutual block]
    D -->|Mutual| F[Mutual.lean<br/>emit tagged single]
    D -->|Simple| G[Simple.lean<br/>emit basis encoding]
    E --> H[Generated declarations]
    F --> H
    G --> H
    H -->|Kernel check| I[Lean kernel validates]
    I -->|Serialize| J[Output NDJSON]

    style B fill:#fff9c4,stroke:#f57f17
    style D fill:#e1f5fe,stroke:#01579b
    style H fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### Step-by-Step:
1. **Parse**: Read `lean4export` NDJSON into `EDecl` records (index-based, lazy)
2. **Analyze**: Detect nested occurrences, mutual blocks, and select encoding routes
3. **Generate**: Emit ordinary Lean declarations (definitions, theorems) using the selected arm
4. **Check**: Kernel-check the generated island (optional, but default)
5. **Serialize**: Write the transformed NDJSON to output

---

## Summary Comparison: All Five Repositories

| Repository | Primary Goal | Term/Expr Strategy | Key Innovation |
| :--- | :--- | :--- | :--- |
| **`con-leche`** | Verify a custom, hardened kernel | **Custom `ConLeche.Expr`**: Type-safe `fvar`, packed hash, no elaborator artifacts | Self-contained, verification-optimized kernel syntax |
| **`lean4lean`** | Reimplement Lean 4 kernel + metatheory | **Dual**: Official `Lean.Expr` (kernel) + minimal `VExpr` (metatheory) | Faithful to the real kernel, but proves theorems on a stripped-down model |
| **`metarocq`** | Certified plugin/tactic development | **Reified `Template.term` / `PCUIC.term`**: Exact mirror of Rocq's kernel AST inside Rocq | Allows writing and proving correct AST manipulations *inside* the prover |
| **`domain-semantics-lean`** | Prove deep metatheorems (injectivity, no-confusion) | **Minimal `Term` + Syntax-labeled tokens/observations**: Untyped AST glued to a denotational domain | **Labels in the domain**: Syntactic consequences are read directly from semantic soundness |
| **`lean-inductive-models`** | Translation validation of inductives to a fixed basis | **Official `Lean.Expr` everywhere**: No custom AST, but DAG-safe traversal | **DAG memoization**: Linear-time traversal of exponentially-large trees; reduction to a 4-primitive basis |

---

## Conclusion

`lean-inductive-models` is a **pragmatic, engineering-focused** tool that takes a different philosophical stance from the other projects:

- It does not seek to verify a kernel or prove metatheorems about the syntax.
- It does not define a custom AST to make verification easier.
- Instead, it **uses Lean's native syntax** and focuses on **efficient, correct transformation** of that syntax.

Its core contribution is the **DAG-safe traversal discipline** (`ExprDag.lean`) and the **multi-layer reduction pipeline** that translates arbitrary inductives into a small, trusted basis. The generated models are ordinary Lean code that the tool is configured to kernel-check, providing operational translation validation—not a formally verified generator or structural checker. No generated island was built during this analysis.

---

## Proved theorems and verification status

**Commit analyzed:** `86caadd` ("Run the W core at the tree-arm owner's own sort") · **Method:** source inspection, no builds run · **Details:** [02-proved-theorems.md](02-proved-theorems.md)

Key findings on generated model theorems vs. proofs about the generator:

1. **Generated model theorems are emitted, not independently built here.** The tool emits `iota_j`, `proj_j.iota`, `unitlike`, `eta`, and `ruleK` theorems as ordinary Lean declarations and normally kernel-checks each generated island by default (`--type-check-generated`). These are theorems *about the generated model*, not about the generator; this audit did not generate or compile an island.

2. **No translation-correctness/refinement theorems exist (ABSENT).** A exhaustive search of `src/` found zero theorems stating "the generator produces a correct translation" or "the model refines the source." The source has 704 `def` declarations but only 5 `theorem`/`lemma` declarations (mostly in comments).

3. **No `sorry` in source (ABSENT).** `grep -rn "sorry" src/` returns nothing. The only `sorry` occurrences are in unrelated `con-leche` test fixtures.

4. **Checker independence has a mechanical check, but it was not run.** `test/scripts/check-checker-imports.sh` is intended to ensure the structural checker (`Check/`) never imports generator modules (`Gen`, `Simple`, `Mutual`, etc.). It is a shell script, not a kernel-checked theorem, and was not executed in this audit.

5. **Axioms in generated output are ASSUMED.** Generated models may use `Classical.choice`, `propext`, and `Quot.sound` (for deriving `funext`). These are standard Lean axioms, explicitly spliced into the output.

6. **Kernel checking is a partial but not full substitute for a verified generator.** When run, the kernel ensures generated code is well-typed and emitted theorems are true. However, the **correctness of the translation itself** relies on the structural checker — which is ordinary, unverified Lean code. The README acknowledges: *"The checker and the constructions themselves are still ordinary, unverified Lean code; a future verified checker could reduce that remaining trust."*
