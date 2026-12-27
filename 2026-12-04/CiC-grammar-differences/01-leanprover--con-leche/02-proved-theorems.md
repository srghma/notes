# ConLeche: Proved Theorems and Verification Status

**Repository:** `leanprover/con-leche` (external Lean kernel checker)
**Commit:** `ee811aeff` — "Task #697: the unit test of a literal operation in a loop's rule reads the normalised rule"
**Toolchain:** `leanprover/lean4:v4.37.0`
**Analysis method:** Source inspection only. No builds were run.

---

## Scope and Method

This document analyzes the formal theorem development in the `con-leche` repository, focusing on:

1. **Kernel/type-checker correctness theorems** — proofs about the `ConLeche.Expr` representation and the type checker
2. **Set-theoretic model** — the `SetTheory` interface and `IsModel` semantics
3. **Soundness/completeness of checking** — the bridge between the cached implementation and the pure specification
4. **Sorry/axiomatic gaps** — any `sorry`, `axiom`, `parameter`, or `conjecture` in the proof code
5. **ConLeche.Expr vs frontend conversion** — distinguishing kernel-internal proofs from parser/conversion proofs

The repository is large (~9,570 theorems/lemmas in `ConLeche/`, ~1,433 in `whitepaper/`). This is a **non-exhaustive** analysis of headline results.

---

## Status Legend

| Status | Meaning |
|--------|---------|
| **PROVED** | A declaration with an actual proof and no `sorry`/`admit` in that declaration |
| **ASSUMED** | `sorry`, `axiom`, `Parameter`, `Conjecture`, `Hypothesis`, or explicit unverified assumption |
| **INTENDED** | Mentioned only as a goal/comment/README claim |
| **ABSENT** | No relevant declaration found |

---

## 1. Main Theorems (Consistency)

### 1.1 `main_json_model` — PROVEN

**File:** `ConLeche/MainTheorem.lean:47-51`

```lean
theorem main_json_model (V : Type w) [SetTheory V] {file : String} {fs : FS}
    (h : ModelIO.CanGive (Driver.runArgs ["--", file]) fs 0) :
    ∃ b r, fs.file file = some b ∧ parseChunks [b] = .ok r ∧
      ∃ model, IsModel V model (· ∈ constantsOf r.decls.toList) :=
  json_isModel V h
```

**Status:** PROVED

Under the theorem's `ModelIO.CanGive` and `[SetTheory V]` assumptions, every accepted JSON input has a model in every such set theory `V`. The proof delegates to `json_isModel`.

### 1.2 `main_no_False` — PROVEN (Main Corollary)

**File:** `ConLeche/MainTheorem.lean:56-59`

```lean
theorem main_no_False (V : Type w) [SetTheory V] {file : String} {fs : FS} {b : ByteArray}
    (h : ModelIO.CanGive (Driver.runArgs ["--", file]) fs 0) (hb : fs.file file = some b)
    (hF : jsonWithTheoremFalse [b]) : False :=
  json_no_False V h hb hF
```

**Status:** PROVED

Under the same IO/model assumptions, no accepted file declares a theorem of type `False`. This is the headline relative consistency corollary.

### 1.3 `main_oleans`, `main_compare_model`, `main_modular`, etc. — PROVEN

**File:** `ConLeche/MainTheorem.lean` (multiple theorems)

The same model-existence guarantee is proved for:
- `.olean` file reading (`main_oleans`)
- Challenge/solution comparison (`main_compare_json_model`, `main_compare_model`)
- Modular checking (`main_modular`, `main_modular_one`, `main_modular_compare`, `main_modular_compare_one`)
- Modular comparison with no-False (`main_modular_compare_no_False`)

**Status:** PROVED (all of the above)

### 1.4 Axiom dependencies — PINNED

**File:** `tests/ConLecheTests/Axioms.lean`

The test module uses `#guard_msgs` with `#print axioms` to pin the listed capstone theorems (not every declaration in the repository) to depend only on:

```
[propext, Classical.choice, Quot.sound]
```

**Status:** PROVED (the pin test itself is a theorem about axiom dependencies)

---

## 2. Set-Theoretic Model

### 2.1 `SetTheory` class — INTERFACE / ASSUMED FIELDS

**File:** `ConLeche/SetTheory/Core.lean:95-133`

```lean
class SetTheory (V : Type u) where
  Mem : V → V → Prop
  ext : ∀ {x y : V}, (∀ z, Mem z x ↔ Mem z y) → x = y
  upair : V → V → V
  mem_upair : ∀ {z a b : V}, Mem z (upair a b) ↔ z = a ∨ z = b
  sUnion : V → V
  mem_sUnion : ∀ {z x : V}, Mem z (sUnion x) ↔ ∃ y, Mem y x ∧ Mem z y
  power : V → V
  mem_power : ∀ {z x : V}, Mem z (power x) ↔ ∀ w, Mem w z → Mem w x
  regularity : ∀ x : V, (∃ y, Mem y x) → ∃ y, Mem y x ∧ ¬ ∃ z, Mem z y ∧ Mem z x
  image : (V → V) → V → V
  mem_image : ∀ {f : V → V} {a z : V}, Mem z (image f a) ↔ ∃ w, Mem w a ∧ z = f w
  univChain : Nat → V
  univChain_mem : ∀ n : Nat, Mem (univChain n) (univChain (n + 1))
  univChain_tg : ∀ n : Nat, IsTGUniverse Mem (univChain n)
```

**Status:** ASSUMED as an interface: the class fields postulate the set-theoretic operations and laws. The derived constructions and the theorems relative to this interface are proved; the class declaration itself is not a proved model.

This is ZF⁻ (extensionality, pairing, union, power set, regularity, replacement) plus an ω-chain of Grothendieck universes. Infinity and choice are **derived**, not assumed (choice is inherited from Lean's `Classical.choice`).

### 2.2 Derived set operations — PROVEN

**Files:** `ConLeche/SetTheory/Derive/*.lean` (17 files)

All derived sets are constructed from the `SetTheory` interface, not assumed:
- `empty`, `upair`, `sfst`/`ssnd` (ordered pairs)
- `app` (graph application), `pt` (proof point), `truthVal`, `eqv`
- `univ n` (universe tower), `omega` (natural numbers)
- `lfp` (least fixed points), `sep` (separation), `sigma` (dependent sums)
- `quot` (quotients)

**Status:** PROVED (274 theorems in `ConLeche/SetTheory/`)

### 2.3 `IsModel` semantics — PROVEN

**File:** `ConLeche/IsModel.lean`

```lean
def Expr.eval (model : Name → List Nat → V) (φ : LevelParam → Nat) (σ : Nat → V) :
    (BVarIdx → V) → Expr → V
```

A total function reading each `ConLeche.Expr` as a set. `IsModel V model C` says every constant in `C` holds in `model`:
- `model c.name vals ∈ˢ Expr.eval ... c.type` (the constant is a member of its type's denotation)
- For definitions: `model c.name vals = Expr.eval ... value` (the definition equals its value's denotation)
- For recursors: each rule's ι equation holds (`RuleHolds`)

**Status:** PROVED (the definitions are total functions; the laws about them are in `ConLeche/Semantics/`)

### 2.4 Carneiro bridge — PROVEN

**File:** `bridge/lean4lean-model/ConLecheBridge/Carneiro.lean`

```lean
theorem carneiro_implies_conleche : OmegaInaccessibles.{u} →
  Nonempty (Σ V : Type (u + 1), ConLeche.SetTheory V)
```

Mario Carneiro's `OmegaInaccessibles` hypothesis (ω-many inaccessible cardinals) implies the existence of a `SetTheory` instance on Mathlib's `ZFSet`.

**Status:** PROVED (separate Lake package, depends on Mathlib)

---

## 3. Pure Checker Soundness

### 3.1 `model_exists` — PROVEN

**File:** `ConLeche/Model/PureChecker.lean:42-53`

```lean
theorem model_exists (V : Type w) [SetTheory V]
    (cfg : Cached.Config) (hv : cfg.mode = .verified) (ha : cfg.allowAxioms = false)
    (pins : List NatOpPinSet) (ds : Array Declaration)
    (accepted : (checkDecls cfg pins ds).isOk) :
    ∃ model, IsModel V model (· ∈ constantsOf ds.toList)
```

Every stream the pure checker accepts (without allowing axioms) has a model.

**Status:** PROVED

### 3.2 `isModelWithAxioms_exists` — PROVEN

**File:** `ConLeche/Model/PureChecker.lean:59-72`

With `--allow-axioms`, a weaker guarantee: every declaration whose non-standard axioms have non-empty types in the model holds.

**Status:** PROVED

### 3.3 Cached ↔ Pure equivalence — PROVEN

**Files:** `ConLeche/Verify/Cached/KnotC.lean`, `ConLeche/Verify/Cached/DeclsComplete.lean`

The cached core (used by the actual checker) is proven equivalent to the pure specification:
- `ssimC`: a cached answer is the pure one
- `ssimC_complete`: the cached core answers where the pure one does
- `checkDecls_iff`: the cached fold accepts exactly when the pure fold does
- `pureRun_iff_declsRun`: equivalence of the run functions

**Status:** PROVED

This is the **soundness/completeness of checking** — the cached implementation (with memoization, hash maps, etc.) is proven to accept exactly the same inputs as the pure, specification-level checker.

---

## 4. Kernel/Type-Checker Correctness (ConLeche.Expr)

### 4.1 `Expr` representation properties — PROVEN

**File:** `ConLeche/Kernel/Expr.lean`

The `ConLeche.Expr` inductive has proven properties:
- `beqMemo_iff`: memoized equality is equivalent to structural equality
- `beqMemo_eq`: memoized equality equals `decide (a = b)`
- `decEq_eq_decEqPtr`: the pointer-based decision procedure is equivalent to structural equality
- `bvarOfData_lt`, `fvarOfData_lt`: bounds on the packed data word fields

**Status:** PROVED

These are kernel-internal proofs about the `ConLeche.Expr` representation, distinct from frontend conversion proofs.

### 4.2 Type-checker knot — PROVEN (as specification)

**File:** `ConLeche/Kernel/TypeChecker.lean`

The core type-checking functions (`whnfCore`, `whnf`, `inferTypeCore`) are defined as a **least fixed point** (`partial_fixpoint`), not a fuel recursion. The proofs reason about answers by the knot's unfolding equations and fixpoint induction.

**Status:** PROVED (the knot is the specification; semantic verification is in `ConLeche/Verify/`, `ConLeche/Semantics/`, `ConLeche/Model/`)

### 4.3 Verification lemmas — PROVEN (6,582 theorems in `ConLeche/Verify/`)

The `ConLeche/Verify/` directory contains the bulk of the proof development:
- `Verify/OpenVars.lean`, `Verify/Subst.lean`, `Verify/Shift.lean` — variable operations
- `Verify/InferLeaves.lean`, `Verify/WhnfLe.lean` — inference and weak-head normalization lemmas
- `Verify/Locality/` — locality proofs for the cached core
- `Verify/Inductives/` — positivity and induction lemmas
- `Verify/Rules/` — reduction rule soundness
- `Verify/Cached/` — cached core equivalence proofs
- `Verify/Frontend/` — **frontend conversion proofs** (JSON parser, .olean parser)
- `Verify/Scan/` — JSON scanner correctness

**Status:** PROVED (non-exhaustive; 6,582 theorems/lemmas)

---

## 5. Frontend Conversion (Distinct from Kernel Proofs)

### 5.1 JSON parser — PROVEN

**Files:** `ConLeche/Verify/Scan/Proof/`, `ConLeche/Verify/Frontend/`

The JSON parser is verified against a naive specification:
- `JsonParseCorrect.lean` — the fast parser is correct w.r.t. the naive one
- `Line.lean`, `Objects.lean`, `Keys.lean` — line-level correctness

**Status:** PROVED

### 5.2 `.olean` parser — PROVEN

**Files:** `ConLeche/Verify/Frontend/Olean/`

The `.olean` reader has a "naive" specification (`decodeModuleSpec` in `Frontend/Olean/View.lean`) and the actual optimized parsers are proven correct with respect to it. Note: the specification itself is **not** proven to match how Lean interprets its data structures — this is only tested (via `olean-compare`).

**Status:** PROVED (parser ↔ naive spec), but the naive spec ↔ Lean's actual interpretation is **INTENDED** (tested, not proven)

### 5.3 Frontend vs Kernel distinction

| Aspect | Frontend Conversion | Kernel/Type-Checker |
|--------|-------------------|---------------------|
| What it proves | Parsers correctly decode input format | Type checker accepts only well-typed terms |
| Representation | `Lean.Expr` → `ConLeche.Expr` conversion | `ConLeche.Expr` operations |
| Files | `ConLeche/Frontend/`, `ConLeche/Verify/Frontend/`, `ConLeche/Verify/Scan/` | `ConLeche/Kernel/`, `ConLeche/Verify/` (non-Frontend), `ConLeche/Semantics/` |
| Key theorems | Parser correctness w.r.t. naive spec | `model_exists`, `IsModel` laws, cached↔pure equivalence |

**Status:** Both are PROVED, but they are **distinct proof developments**. The frontend conversion proofs do not depend on the kernel type-checker proofs, and vice versa.

---

## 6. Sorry and Axiomatic Gaps

### 6.1 `sorry` occurrences — MINIMAL

**File:** `ConLeche/Challenge.lean`

The only `sorry` occurrences in `ConLeche/` are in `Challenge.lean`, which **intentionally** states the main theorems with `sorry` for their proofs. The module docstring explains:

> "This module states the theorems the project exists to prove, about runs of the `con-leche` binary, with `sorry` for their proofs; the proofs are in `ConLeche/MainTheorem.lean`. Nothing imports this file."

Additionally, `Challenge.lean` defines **holes** (the checker's own functions like `Driver.runArgs`, `Frontend.parseChunks`) as `def ... := sorry`. These are intentional: the theorems in `Challenge.lean` are statements about the implementation that fills these holes, and the actual proofs are in `MainTheorem.lean` which imports the real implementation.

**Status:** ASSUMED (intentional — these are theorem statements, not proof gaps)

### 6.2 No `axiom`/`parameter`/`conjecture` in proof code

Searching for `^axiom`, `^parameter`, `^conjecture` in `ConLeche/` finds only comments and docstrings, not actual declarations. The `SetTheory` class fields are typeclass assumptions (by design), not `axiom` declarations.

**Status:** PROVED (no unintended axiomatic gaps)

### 6.3 Axiom pin — CONFIRMED

**File:** `tests/ConLecheTests/Axioms.lean`

All capstone theorems are pinned to depend only on `[propext, Classical.choice, Quot.sound]` — Lean's three standard axioms. The test uses `#guard_msgs` to fail the build if any `sorry` or new axiom enters a capstone's proof term.

**Status:** PROVED

### 6.4 IO model assumptions

**File:** `ConLeche/Frontend/CheckerIO.lean`

The theorems about the full binary (including IO) use a `ModelIO` typeclass that idealizes file operations. The README acknowledges these assumptions:
- Files accessed are not changing under the checker's nose
- `liftIO` code has no side effects affecting file reading

These are **explicit unverified assumptions** about the real file system.

**Status:** ASSUMED (documented in README as trusted assumptions)

### 6.5 Compiler/runtime trust surface

The `#print axioms` pin is not a complete trusted-computing-base proof. Its own documentation says it is blind to compiler escapes such as `@[implemented_by]` and `@[computed_field]`; `tests/trust-surface.sh` is the companion check for the compiled/runtime surface. The README also warns that bugs in Lean runtime support for `Nat` can cause unsoundness in accelerated operations. Thus the logical axiom pin and the IO assumptions do not eliminate the runtime/compiler trust surface.

---

## 7. Model/Soundness/Completeness Assessment

### 7.1 Consistency — PROVED

The main theorem (`main_no_False`) proves that no input accepted under the stated `ModelIO`/`SetTheory` assumptions declares a theorem of type `False`. This is a **relative consistency** result, not an unconditional proof about every runtime/compiler escape.

### 7.2 Soundness — PROVED

The model-existence theorems (`main_json_model`, `model_exists`) prove **soundness**: every accepted declaration has a set-theoretic model, meaning every accepted theorem's statement is true in the model.

### 7.3 Completeness — PROVED (cached ↔ pure)

The cached implementation is proven **complete** with respect to the pure specification: `ssimC_complete` and `checkDecls_iff` show the cached core accepts exactly when the pure one does. This closes the logical specification gap; the compiler/runtime trust surface in §6.5 remains separate.

### 7.4 Reduction laws — PROVED (not a normalization theorem)

The `IsModel` semantics uses `Expr.eval`, a total function. The laws about reduction (`WD_beta`, `WD_zeta`, `eval_zeta` in `ConLeche/Semantics/EvalWD.lean`) prove that evaluation commutes with the stated reduction rules. These are semantic reduction laws, not a proof of strong normalization or termination of every well-typed term.

### 7.5 Semantic/set-theoretic model — PROVED

A semantic model **exists**: the `SetTheory` interface is instantiated on Mathlib's `ZFSet` under Carneiro's `OmegaInaccessibles` hypothesis (`carneiro_implies_conleche`). The model construction is in `ConLeche/Model/` (1,801 theorems), building the model incrementally as declarations are checked.

---

## 8. Summary Table

| Category | Status | Key Files |
|----------|--------|-----------|
| Main consistency theorems | **PROVED** | `ConLeche/MainTheorem.lean` |
| Set-theoretic model (`SetTheory`) | **INTERFACE / ASSUMED FIELDS**; concrete instance relative to `OmegaInaccessibles` | `ConLeche/SetTheory/Core.lean`, `bridge/lean4lean-model/ConLecheBridge/Carneiro.lean` |
| Derived set operations | **PROVED** | `ConLeche/SetTheory/Derive/` |
| `IsModel` semantics | **PROVED** | `ConLeche/IsModel.lean` |
| Pure checker soundness | **PROVED** | `ConLeche/Model/PureChecker.lean` |
| Cached ↔ pure equivalence | **PROVED** | `ConLeche/Verify/Cached/` |
| Kernel `Expr` properties | **PROVED** | `ConLeche/Kernel/Expr.lean` |
| Verification lemmas | **PROVED** (6,582) | `ConLeche/Verify/` |
| Frontend JSON parser | **PROVED** | `ConLeche/Verify/Scan/` |
| Frontend `.olean` parser | **PROVED** (w.r.t. naive spec) | `ConLeche/Verify/Frontend/Olean/` |
| Carneiro bridge (Mathlib) | **PROVED** | `bridge/lean4lean-model/` |
| `sorry` in `Challenge.lean` | **ASSUMED** (intentional) | `ConLeche/Challenge.lean` |
| IO model assumptions | **ASSUMED** (documented) | `ConLeche/Frontend/CheckerIO.lean` |
| `.olean` spec ↔ Lean actual | **INTENDED** (tested only) | `ConLeche/Frontend/Olean/View.lean` |

---

## 9. Key Findings

1. **The capstone consistency development is complete relative to its `SetTheory` interface and IO model assumptions.** The axiom-pin test covers the listed capstones and reports only `propext`, `Classical.choice`, and `Quot.sound`; it does not make the `SetTheory` interface itself a proved model.

2. **The set-theoretic model is well-founded.** The `SetTheory` interface is minimal (ZF⁻ + ω-chain of Grothendieck universes), and everything else is derived. The bridge to Mathlib's `ZFSet` under Carneiro's hypothesis provides a concrete instantiation.

3. **The cached implementation is proven equivalent to the pure specification.** This closes the logical specification gap, but not the runtime/compiler trust surface: `@[implemented_by]`, `@[computed_field]`, accelerated `Nat` support, and the documented IO assumptions remain outside the `#print axioms` pin (see `tests/trust-surface.sh`).

4. **Frontend conversion and kernel proofs are distinct.** The JSON/.olean parser correctness is a separate development from the `ConLeche.Expr` type-checker proofs. Both are proved, but they address different concerns.

5. **The only `sorry` occurrences are intentional.** They are in `Challenge.lean`, which states theorem statements with holes for the implementation. The actual proofs are in `MainTheorem.lean`.

6. **The "certification tax" is a deliberate design choice.** The checker does extra type comparisons beyond strict soundness needs to make the model proof easier. This is documented in the README and is not a soundness gap.

7. **The `.olean` specification gap is acknowledged.** The naive parser specification is not proven to match Lean's actual interpretation of `.olean` files — only tested. This is a known limitation.

---

*Analysis based on source inspection at commit `ee811aeff`. No builds were run.*
