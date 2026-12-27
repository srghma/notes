# ConLeche Expression Representation Analysis

## Overview

ConLeche uses its own custom `Expr` inductive type defined in `ConLeche/Kernel/Expr.lean`, deliberately **not** reusing `Lean.Expr` from the standard library. This design choice keeps the verification story clean by avoiding cached metadata and using a more type-safe representation.

## Key Differences from Lean.Expr

### 1. Type-Safe Free Variables (nanoda style)

**Lean.Expr:**
```lean
| fvar (fvarId : FVarId)
```
Free variables carry only an identifier; their type lives in a separate `LocalContext`.

**ConLeche.Expr:**
```lean
| fvar (idx : Nat) (type : Expr)
```
Free variables carry **both** a de Bruijn level index **and** their type. This makes the local context implicit in every open term, improving type safety.

### 2. No Metavariables

**Lean.Expr:**
```lean
| mvar (mvarId : MVarId)
```

**ConLeche.Expr:**
No `mvar` constructor. Metavariables never reach the kernel, so they're not needed.

### 3. No Metadata

**Lean.Expr:**
```lean
| mdata (data : MData) (expr : Expr)
```

**ConLeche.Expr:**
No `mdata` constructor. Annotations and metadata are stripped before kernel processing.

### 4. Simplified Binders

**Lean.Expr:**
```lean
| lam (binderName : Name) (binderType : Expr) (body : Expr) (binderInfo : BinderInfo)
| forallE (binderName : Name) (binderType : Expr) (body : Expr) (binderInfo : BinderInfo)
```

**ConLeche.Expr:**
```lean
| lam (type body : Expr)
| forallE (type body : Expr)
```
No binder names or `BinderInfo`. These are only needed for error messages and elaboration, not kernel checking.

### 5. De Bruijn Levels vs Indices

- **Bound variables (`bvar`)**: Use de Bruijn **indices** (counting up from the innermost binder)
- **Free variables (`fvar`)**: Use de Bruijn **levels** (counting from the outermost binder)

This hybrid approach follows nanoda's representation, making substitution and opening more efficient.

## The ConLeche Expr Inductive

```lean
inductive Expr where
  | bvar (i : Nat)                              -- Bound variable (de Bruijn index)
  | fvar (idx : Nat) (type : Expr)              -- Free variable with type
  | sort (u : Level)                            -- Type universe (Prop, Type u, Sort u)
  | const (n : Name) (us : List Level)          -- Constant with universe levels
  | app (f a : Expr)                            -- Function application
  | lam (type body : Expr)                      -- Lambda abstraction
  | forallE (type body : Expr)                  -- Dependent function type
  | letE (type value body : Expr)               -- Let expression
  | lit (l : Literal)                           -- Literal (Nat, String)
  | proj (structName : Name) (idx : Nat) (e : Expr)  -- Structure projection
```

## Cached Data Word

Each `Expr` node has a computed field `data : UInt64` that packs:

| Bits | Field | Width | Purpose |
|------|-------|-------|---------|
| 63…32 | `hash` | 32 | Cached hash for O(1) equality |
| 31 | reserved | 1 | - |
| 30…16 | `bvarB` | 15 | Loose bound variable bound (saturating) |
| 15…1 | `fvarB` | 15 | Free variable range (saturating) |
| 0 | `hasLP` | 1 | Has level parameters? |

This enables:
- **O(1) hashing**: No tree traversal needed
- **O(1) bound checks**: Quick loose-bvar and fvar range queries
- **α-equivalence**: Hashing and equality are the same (no display data)

## Input vs Internal Terms

### Input Terms (from .olean files)
- **Closed**: No free variables
- Use only `bvar` (de Bruijn indices)
- Must satisfy `looseBVarsBounded 0` (all bound variables are properly bound)

### Internal Terms (during checking)
- May contain `fvar`s (introduced when opening binders)
- Use de Bruijn levels for `fvar`s
- Type annotations are implicit in `fvar` constructors

## Design Rationale

1. **Verification-friendly**: No cached metadata means the inductive is simpler to reason about
2. **Type-safe**: Free variables carry their types, making the local context explicit
3. **Efficient**: Packed data word enables O(1) operations
4. **Kernel-focused**: Strips elaborator-only features (mvars, mdata, binder names)
5. **nanoda-inspired**: De Bruijn levels for fvars improve substitution performance

## Conversion from Lean.Expr

The frontend (`ConLeche/Frontend/`) reads `.olean` files and converts `Lean.Expr` to `ConLeche.Expr`:

1. Strip `mvar` and `mdata` nodes
2. Extract binder names and `BinderInfo` (not stored)
3. Convert `FVarId` to de Bruijn level + type
4. Compute the packed data word for each node

This conversion happens once during parsing; the kernel only sees `ConLeche.Expr`.

## Summary

ConLeche's `Expr` is a **simplified, type-safe, verification-friendly** version of Lean's kernel expressions. It trades elaborator features (metavariables, metadata, binder names) for:
- Explicit type information in free variables
- Efficient cached operations via a packed data word
- A cleaner verification story without display data
- nanoda-style de Bruijn levels for better substitution

The result is a representation optimized for kernel checking and formal verification, not for interactive development or error reporting.

---

## Proved theorems and verification status

**Repository:** `leanprover/con-leche` at commit `ee811aeff` (toolchain `leanprover/lean4:v4.37.0`)

ConLeche is an external Lean kernel checker with a substantial **consistency development relative to its `SetTheory` interface and IO model assumptions**. The main result: any input the checker accepts has a model in every such set theory, hence contains no proof of `False`. The `SetTheory` class itself is an axiomatic interface, not a proved model; a concrete instance is obtained from Mathlib under `OmegaInaccessibles`. See [02-proved-theorems.md](./02-proved-theorems.md) for the detailed analysis.

**Headline findings:**

1. **Main theorem (PROVED, relative to its assumptions):** `ConLeche.main_json_model` / `ConLeche.main_no_False` (`ConLeche/MainTheorem.lean`) — under the stated `ModelIO` and `[SetTheory V]` assumptions, every accepted JSON input has a model in every such set theory; no accepted file declares a theorem of type `False`. The listed capstones are pinned to `propext`, `Classical.choice`, and `Quot.sound` in `tests/ConLecheTests/Axioms.lean`.

2. **Set-theoretic model (INTERFACE + RELATIVE INSTANCE):** `ConLeche.SetTheory` class (`ConLeche/SetTheory/Core.lean`) postulates ZF⁻-style operations and an ω-chain of Grothendieck universes; its fields are assumptions, while derived sets are constructed from them. A concrete instance on Mathlib's `ZFSet` is proved from Carneiro's `OmegaInaccessibles` hypothesis (`bridge/lean4lean-model/ConLecheBridge/Carneiro.lean`).

3. **Pure checker soundness (PROVED):** `ConLeche.model_exists` (`ConLeche/Model/PureChecker.lean`) — every stream `checkDecls` accepts in verified mode has a model. The cached core is proven equivalent to the pure specification (`ConLeche/Verify/Cached/KnotC.lean`: `ssimC`, `ssimC_complete`).

4. **Capstone proofs have no `sorry` gaps:** the intentional holes are in `Challenge.lean`; the capstone proofs are in `MainTheorem.lean`. The axiom-pin test covers the listed capstones and reports only the three standard Lean axioms. This does not erase the assumptions in the `SetTheory` interface or the documented IO model assumptions.

5. **Frontend conversion (PROVED, separate from kernel):** The `.olean` parser (`decodeModuleSpec`) and JSON parser are verified against naive specifications (`ConLeche/Verify/Scan/`, `ConLeche/Verify/Frontend/`). These are distinct from the `ConLeche.Expr` kernel proofs — the frontend conversion correctness is about parsing, not type-checking.

6. **Certification tax (INTENDED):** The checker does extra type comparisons beyond strict soundness needs (e.g., comparing lambda bodies' types) to make the model proof easier. This is a deliberate design tradeoff, documented in the README.
7. **Runtime trust surface remains:** the axiom pin does not cover `@[implemented_by]`/`@[computed_field]` compiler escapes or accelerated `Nat` runtime bugs; `tests/trust-surface.sh` is the companion check. The consistency result is relative to the `SetTheory` and `ModelIO` assumptions, not an unconditional claim about every compiled execution.
