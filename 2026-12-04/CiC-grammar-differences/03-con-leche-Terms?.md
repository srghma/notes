Based on a comprehensive search of the repository, ConLeche does **not** use a separate `Term` or `AST` datatype. Instead, it relies on a highly disciplined, layered architecture centered around a single core syntax (`ConLeche.Expr`), supplemented by specialized relational and semantic representations.

Here is the complete breakdown of the "term-like" grammars and structures used in the repo:

---

### 1. The Core Syntax: `ConLeche.Expr`
**Location:** `ConLeche/Kernel/Expr.lean`

This is the **only** abstract syntax tree used for terms in the kernel. As detailed previously, it is a hardened, verification-friendly subset of `Lean.Expr` (no `mvar`, no `mdata`, type-carrying `fvar`, packed hash word).

---

### 2. The Stream Parsing Grammar: `ConLeche.Frontend.ExprRec`
**Location:** `ConLeche/Frontend/Scan/Records.lean`

Before becoming `ConLeche.Expr`, terms exist as an index-based "grammar" for parsing the `lean4export` NDJSON stream. This is not a tree of references, but a tree of **indices** into linear pools (names, levels, expressions).

```lean
inductive ExprRec where
  | bvar (k : Nat)
  | sort (u : Nat)
  | const (name : Nat) (us : List Nat)      -- Indices, not direct references
  | app (fn arg : Nat)
  | lam (name : Nat) (binderInfo : BinderInfoRec) (type body : Nat)
  -- ... (retains stream fields like `name` and `binderInfo` that the kernel discards)
```
**Purpose:** Enables zero-allocation, single-pass parsing of massive `.olean` files. Resolution to `ConLeche.Expr` happens later in the semantic layer (`applyLine`).

---

### 3. Relational "Grammars" (Operational Semantics)
**Location:** `ConLeche/Rules/Rel.lean`

Instead of defining a separate computational term language (like an IR or a small-step semantics AST), ConLeche defines **inductive relations over `ConLeche.Expr`**. These relations act as the formal grammar for the kernel's behavior:

```lean
/-- The inference grade: `full` (front door) or `io` (infer-only lane). -/
inductive Grade where | full | io

/-- Reduction relation (beta, iota, delta, zeta). -/
inductive Red (env : Env) : Nat → Expr → Expr → Prop where ...

/-- Definitional equality. -/
inductive DefEq (env : Env) : Nat → Expr → Expr → Prop where ...

/-- Type inference. -/
inductive Infer (env : Env) : Grade → Nat → Expr → Expr → Prop where ...

/-- ι-rule certificate checking (case analysis on inductives). -/
inductive CertsF (env : Env) : Nat → Expr → List Expr → Prop where ...
```
**Purpose:** These relations are the "source of truth" for the kernel's operational semantics. They are proven sound against the set-theoretic model (`ConLeche/Model/Rules/*`).

---

### 4. Set-Theoretic Semantic Values
**Location:** `ConLeche/SetModel/Value.lean` & `ConLeche/SetModel/Ops.lean`

When interpreting terms into the set-theoretic model (`V`), ConLeche does not use a separate "semantic AST". Instead, it defines **noncomputable set-theoretic constructions** that directly mirror the kernel's constants and binders:

```lean
/-- The dependent function space at codomain sort `v`. -/
noncomputable def piR (v : Nat) (A : V) (B : V → V) : V := ...

/-- Abstraction at codomain sort `v`. -/
noncomputable def lamR (v : Nat) (A : V) (F : V → V) : V := ...

/-- Built-in constants as set-theoretic values. -/
noncomputable def natSuccV : V := lamV omega natsucc
noncomputable def natRecV (u : Nat) : V := ...
noncomputable def psigmaV (u v : Nat) : V := ...
noncomputable def quotV (u c : Nat) : V := ...
```
**Purpose:** Provides the denotational semantics. `ConLeche.Expr.eval` (in `ConLeche/IsModel.lean`) maps `ConLeche.Expr` directly into these `V` values, proving that the kernel's syntax correctly models Lean's foundational rules.

---

### 5. Verification Views and Classifiers
**Location:** `ConLeche/Verify/Cached/`, `ConLeche/Model/Inductives/`

For specific verification tasks, ConLeche defines lightweight "view" structures that decompose or classify `Expr` without creating a full alternative grammar:

```lean
/-- Classifies the head of a term for ι-reduction (is it a constructor? stuck?). -/
inductive MajorView where
  | ctor (e : Expr) (cj : Name) (usj : List Level) (cvj : ConstantVal) (nP nF : Nat) (induct : Name)
  | stuck (e : Expr)

/-- Classifies fields during positivity checking. -/
inductive NestFieldKind where ...
inductive RecFieldKind where ...
```

---

### Summary: Why No Separate `Term` or `AST`?

ConLeche's architecture deliberately avoids a separate `Term` or `AST` datatype for three reasons:

1. **Single Source of Truth:** By using `ConLeche.Expr` everywhere, there is no "translation gap" between parsing, type checking, and verification. Every lemma about `Expr` applies universally.
2. **Relational over Functional:** Instead of a functional small-step semantics (which would require a separate `Term` datatype for intermediate states), ConLeche uses inductive relations (`Red`, `DefEq`) over the existing `Expr`. This is more amenable to Coq/Lean-style theorem proving.
3. **Direct Denotational Semantics:** The `SetModel` interprets `Expr` directly into set-theoretic values (`V`), bypassing the need for an intermediate "semantic AST" layer.

The pipeline is strictly:
**NDJSON Stream** → `ExprRec` (indices) → **Resolution** → `ConLeche.Expr` (kernel syntax) → **Relations** (`Red`/`DefEq`) / **Semantics** (`Expr.eval` into `V`).
