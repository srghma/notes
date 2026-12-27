Based on the analysis of the `lean4lean` repository, its approach to expression representation is fundamentally different from `ConLeche`.

While `ConLeche` defines its own custom kernel `Expr` from scratch, **`lean4lean` reuses the official `Lean.Expr` for its executable kernel**, but defines a separate, highly simplified expression type (`VExpr`) exclusively for its formal metatheory and verification.

Here is the breakdown of the term grammars in `lean4lean`:

---

### 1. The Executable Kernel: Official `Lean.Expr`
**Location:** Imported directly from Lean's standard library (`import Lean` / `open Lean`).

Unlike `ConLeche`, `lean4lean` does **not** define its own kernel expression type. The `TypeChecker.lean` and `Replay.lean` modules operate directly on the standard `Lean.Expr`:

```lean
-- From Lean.Expr (used directly by lean4lean)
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
**Purpose:** This allows `lean4lean` to act as a drop-in replacement or verifier for the actual Lean 4 kernel, processing the exact same data structures without a translation layer.

---

### 2. The Metatheory / Verification Layer: `VExpr`
**Location:** `Lean4Lean/Theory/VExpr.lean`

When formalizing the metatheory (typing judgments, strong normalization, environment properties), `lean4lean` defines `VExpr` (Value Expression). This is a **stripped-down, normalized subset** of `Lean.Expr`, heavily inspired by the MetaCoq project's approach.

```lean
inductive VExpr where
  | bvar (deBruijnIndex : Nat)
  | sort (u : VLevel)
  | const (declName : Name) (us : List VLevel)
  | app (fn arg : VExpr)
  | lam (binderType body : VExpr)          -- No binder name or BinderInfo
  | forallE (binderType body : VExpr)      -- No binder name or BinderInfo
```

**Key Omissions (compared to `Lean.Expr`):**
- **No `fvar` or `mvar`**: The metatheory typically works with closed terms or explicitly managed contexts (e.g., `List VExpr` representing the local context `Γ`), making free variables and metavariables unnecessary.
- **No `letE`**: Let-bindings are typically expanded or translated into applications of lambdas in the metatheory.
- **No `lit`, `mdata`, or `proj`**: These are considered elaboration or optimization artifacts. Literals are treated as their constructor expansions, and projections are handled via recursor rules.

**Purpose:** `VExpr` provides a clean, minimal syntax for foundational metatheory. Subject reduction and uniqueness results are present but depend on remaining sorried inversion lemmas; strong normalization and a semantic consistency model are not proved.

---

### 3. Experimental / Exploratory Grammars
**Location:** `Lean4Lean/Experimental/Thierry.lean`, `Thierry2.lean`

These files contain even more radical, semantic-focused expression definitions used for exploring specific metatheoretic ideas (like stratified typing or parallel reduction).

```lean
inductive Expr where
  | bvar : Nat → Expr
  | lam : Expr → Expr → Expr
  | app : Expr → Expr → Expr
  | pi : Expr → Expr → Expr
  | U : Expr  -- Represents the universe directly, not as a sort with a level
```
**Purpose:** These are sandbox environments for testing semantic models (e.g., evaluating expressions into a semantic domain `D`) and are not part of the main verified kernel.

---

### Summary Comparison: `ConLeche` vs. `lean4lean`

| Feature | `ConLeche` | `lean4lean` |
| :--- | :--- | :--- |
| **Kernel `Expr`** | **Custom** (`ConLeche.Expr`). Simplified, type-safe `fvar`, packed hash, no `mvar`/`mdata`. | **Official** (`Lean.Expr`). Uses the standard library's full expression type directly. |
| **Metatheory `Expr`** | Uses the same `ConLeche.Expr`, interpreted via `Expr.eval` into a set-theoretic model (`V`). | **Custom** (`VExpr`). A minimal, closed-term-only subset used exclusively for formal proofs. |
| **Free Variables** | Explicitly typed (`fvar (idx : Nat) (type : Expr)`), following the `nanoda` style. | Relies on standard `FVarId` + `LocalContext` in the kernel; metatheory uses explicit `List VExpr` contexts. |
| **Design Philosophy** | **Self-contained verification**: Own the syntax to guarantee a clean, predictable verification boundary. | **Faithful reproduction + partial metatheoretic abstraction**: Keep the kernel syntax faithful, but prove results about a simplified model with remaining gaps. |

In short, `ConLeche` simplifies the syntax *at the kernel level* to make verification easier, while `lean4lean` keeps the kernel syntax complex (to match Lean) but simplifies it *at the proof/metatheory level* (`VExpr`) to make theorems tractable.

---

## Proved Theorems and Verification Status

**Commit analyzed:** `d0d21c1` (Lean v4.36.0). Source inspection only; no builds run.

Key findings from the `Lean4Lean/Theory/` metatheory (full details in [02-proved-theorems.md](./02-proved-theorems.md)):

1. **Subject reduction is proved (modulo sorries).** `ParRed.hasType` (ChurchRosser.lean:572), `ParRedS.hasType` (:925), `WHRed.hasType` (HeadReduction.lean:119) all have complete proof terms — but they depend on the sorried `IsDefEqU.forallE_inv_stratified` (Injectivity.lean:21).

2. **Church-Rosser is proved (modulo sorries).** `ParRed.church_rosser` (ChurchRosser.lean:913) and `ParRedS.church_rosser` (:1299) have complete proofs — but `ParRedS.church_rosser` uses `NormalEq.parRed` which has 2 sorries (lines 1190, 1209, `extra`/user-rewrite cases).

3. **Uniqueness of typing is proved but depends on sorried lemmas.** `IsDefEq.uniq` (UniqueTyping.lean:13) has a complete proof, but it directly calls `IsDefEqU.sort_inv` and `IsDefEqU.forallE_inv_stratified`, both `sorry` in Injectivity.lean. The file header even says "A bunch of important structural theorems which we can't prove :(".

4. **No strong normalization, no semantic model, no consistency proof.** There is no termination argument (only `CParRed.exists`: every well-typed term can take one parallel step). No set-theoretic/domain model exists in `Theory/` — the `Experimental/Thierry*.lean` files are axiomatized sandbox attempts at Coquand–Huber adequacy. The sorried `sort_inv` is exactly the kind of lemma needed for consistency.

5. **Kernel verification is partial.** The `Verify/` layer relates the executable `Lean.Expr` kernel to the `VExpr` metatheory via ~900 theorems, but has ~15 sorries (mostly `TrProj`/projections and inductive declarations) and ~35 intentional axioms bridging C++ and Lean implementations (e.g., `instantiateN_eq`, `abstractN_eq` in `Verify/Axioms.lean`).

6. **VExpr metatheory is largely complete.** ~500 theorems across `Theory/` with zero sorries in the core files (`VExpr.lean`: 111, `VLevel.lean`: 37, `Typing/Lemmas.lean`: 118, `Typing/Strong.lean`: 47, `Typing/HeadReduction.lean`: 63). The gaps are concentrated in inversion/uniqueness lemmas and inductive types.
