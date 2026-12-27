# Metalean: Proved Theorems and Verification Status

**Repository:** `/home/srghma/projects/metalean`
**Commit:** `a7b6883` ("site")
**Method:** Source inspection only. No builds or kernel checks were run. All findings are from reading the Lean source at the commit above. The theorem list below is **non-exhaustive** — it covers headline results only, not every lemma in the ~1779 theorem/lemma declarations across 240 files under `Metalean/`.

---

## Scope & Method

- Inspected the current clone at HEAD `a7b6883` using `git ls-files` (585 tracked files; 240 under `Metalean/`, 333 under `site/` which is documentation).
- Searched the entire `Metalean/` tree for `sorry`, `admit`, `axiom`, `parameter`, `conjecture`, `hypothesis` declarations.
- **Result: zero `sorry`/`admit` occurrences. Exactly one `axiom` declaration in the entire repository.**
- Repository-owned formal developments are distinguished from executable checker implementation (`Metalean/Checker/`) and Mathlib dependencies.

## Status Summary

| Category | Status | Location |
| :--- | :--- | :--- |
| Subject reduction (weak-head) | **PROVED** | `Metalean/SubjectReduction.lean` |
| Injectivity of type formers | **PROVED** | `Metalean/Injectivity/Inversion.lean` |
| Uniqueness of typing | **PROVED** | `Metalean/Injectivity/Inversion.lean` (`Defeq.uniqTy`) |
| Normalisation (logical relation) | **PROVED** | `Metalean/Normalisation/Fundamental.lean` |
| Consistency (relative to inaccessible cardinals) | **PROVED** (with axiom) | `Metalean/SetSemantics/Consistency.lean` |
| Fast checker acceptance theorem | **PROVED** | `Metalean/Checker/UnsafeFast/Loader.lean` |
| Universe level decision procedure | **PROVED** | `Metalean/Level/Decide.lean` |
| Inaccessible cardinals sequence | **ASSUMED** (sole axiom) | `Metalean/SetTheory/Cardinal/Inaccessible.lean:48` |
| `sorry` / `admit` gaps | **ABSENT** (none found) | — |

---

## Headline Proved Results (non-exhaustive)

### 1. Subject Reduction for Weak-Head Reduction

**File:** `Metalean/SubjectReduction.lean`

- `Metalean.WHRed.defeq` — subject reduction for single weak-head reduction steps: if `E ⊢ e₁ ⤳ e₂` (WH reduction) and `E[Γ] ⊢ e₁ : t` then `E[Γ] ⊢ e₁ : t ⤳ e₂` (the reduct is definitionally equal at the same type). Covers all reduction rules: beta, zeta, delta, proj, iota, quotIota, quotIndIota, and frame plugging.
- `Metalean.WHRedS.defeq` — same for the reflexive-transitive closure `⤳*`.
- Individual rule lemmas: `WHRed.beta_defeq`, `WHRed.zeta_defeq`, `WHRed.delta_defeq`, `WHRed.proj_defeq`, `WHRed.iota_defeq`, `WHRed.quotIota_defeq`, `WHRed.quotIndIota_defeq`.
- The proofs rely on the inversion lemmas from the domain-theoretic model (see §2).

### 2. Injectivity / Definitional Inversion (Domain-Theoretic)

**Files:** `Metalean/Injectivity/Domain.lean`, `Metalean/Injectivity/Inversion.lean`, `Metalean/Injectivity/Inductive.lean` (1779 lines)

The model uses an inductive `Layer` type with an ω-CPO (omega-complete partial order) structure, built via embedding-projection towers (`Metalean/Order/Tower.lean`, `Metalean/Order/OmegaCompletePartialOrder.lean`). This avoids needing normalisation to prove injectivity.

- `Metalean.TypeEq.sort_inj` (`Inversion.lean:86`) — sort injectivity: `.sort l₁ ≡ .sort l₂ typ` implies `l₁ = l₂`.
- `Metalean.TypeEq.forallE_inj` (`Inversion.lean:90`) — Π-type injectivity.
- `Metalean.TypeEq.ind_head`, `Metalean.TypeEq.ind_inj` (`Inversion.lean:102,115`) — inductive type head and argument injectivity.
- `Metalean.TypeEq.quot_inj` (`Inversion.lean:159`) — quotient type injectivity.
- `Metalean.Defeq.ind_inj` (`Inversion.lean:142`) — definitional equality injectivity for inductives.

### 3. Uniqueness of Typing

**File:** `Metalean/Injectivity/Inversion.lean`

- `Metalean.Defeq.uniqTy` (`Inversion.lean:174`) — if `E[Γ] ⊢ e : t₁` and `E[Γ] ⊢ e : t₂` then `E[Γ] ⊢ t₁ ≡ t₂ typ`. Proved by induction on the typing derivation, using the inversion lemmas above.
- `Metalean.TypeEq.sort_uniq` (`Inversion.lean:228`) — any type-level definitional equality can be refined to equality at a sort.
- `Metalean.TypeEq.level_eq` (`Inversion.lean:248`) — universe level uniqueness.
- `Metalean.Defeq.retype` (`Inversion.lean:253`) — retyping: definitional equality transports across types via `uniqTy`.

### 4. Normalisation via Logical Relation

**Files:** `Metalean/Normalisation/Fundamental.lean`, `Metalean/Normalisation/Reification.lean`, `Metalean/Normalisation/Reducibility.lean`

- `Metalean.Normalisation.normalisation` (`Fundamental.lean:294`) — every well-typed open term normalises: `∃ x, E[Γ] ⊢ a ⇓ x : A`. Proved via a logical relation (reducibility candidates / saturated sets) following Abel et al. 2018.
- `Metalean.Defeq.normalises` (`Fundamental.lean:302`) — definitionally equal terms have a **unique** common normal form (`∃! x, ...`).
- `Metalean.Normalisation.Reification.defeq_iff` (`Reification.lean:49`) — two terms of the same type are definitionally equal **iff** their normal forms coincide. This gives decidability of definitional equality via normalisation.
- `Metalean.Normalisation.Reification.typeEq_iff` (`Reification.lean:54`) — same for type-level equality.
- The `reify` function is `noncomputable` and uses `Classical.epsilon` (classical choice) — this is a definitional choice, not an axiom.

### 5. Consistency (Set-Theoretic Model)

**Files:** `Metalean/SetSemantics/Consistency.lean`, `Metalean/SetSemantics/ClassicalEnv.lean`, `Metalean/SetTheory/Cardinal/Inaccessible.lean`

- `Metalean.consistency` (`Consistency.lean:28`) — if `E` is a well-formed extension of the initial `ClassicalEnv.E` by declarations that are **not axioms**, then `E.Con` (consistency). Here `Env.Con E` (defined at `Metalean/Typing/Env/Defs.lean:93`) means `¬∀ t, E[.nil] ⊢ t typ → ∃ e, E[.nil] ⊢ e : t` — i.e., not every type is inhabited. The proof shows `falseTy` (`∀ P : Prop, P`, i.e. `False`) denotes `∅` in the set-theoretic model.
- The model is built in ZFC using **Grothendieck universes** `V_(κ n).ord` where `κ n` is the n-th inaccessible cardinal.
- The initial environment `ClassicalEnv.E` contains `propext`, `Quot.sound`, `Classical.choice`, and related principles as **environment entries** (typed constants), not as Lean-level axioms. The consistency theorem covers any extension that adds no *new* axioms.

### 6. Fast Checker Acceptance Theorem

**File:** `Metalean/Checker/UnsafeFast/Loader.lean`

- `Metalean.Checker.UnsafeFast.check` (lines ~230–249) — the fast/unsafe checker's main loop returns `{F : FEnv // ∃ (ζ : Sigs) (E : Env ζ), E ⊢ ok ∧ FEnv.Denotes F E}`. This is the **acceptance theorem**: if the fast checker accepts an export, the resulting fast environment denotes a well-formed environment of the formal theory. The `Denotes` relation connects the optimized `FExpr`/`FEnv` representation to the formal indexed `Expr`.
- The slow checker (`Metalean/Checker/Slow/Infer.lean`) has an `executes` theorem (line 330) relating executable runs to the logical judgement `E[Γ] ⊢ a ⇓ x : A`. This is an execution/correctness direction, not by itself a proof of a general sound-and-complete decision procedure; no separate general completeness theorem was identified in the inspected slow-checker sources.

### 7. Universe Level Decision Procedure

**File:** `Metalean/Level/Decide.lean` (33 declaration-like theorem lines: 21 plain and 12 attributed; 35 keyword occurrences including comments)

- A complete decision procedure for universe level comparison, following Géran 2026. Key results include `normalForm_eq_iff` (line 544), `subsLe_iff` (line 423), and the canonical form theorems for level expressions.

---

## Assumptions and Gaps

### Sole Axiom in the Entire Repository

**`Cardinal.exists_inaccessibles`** (`Metalean/SetTheory/Cardinal/Inaccessible.lean:48`):

```lean
axiom exists_inaccessibles :
  ∃ κ : Nat → Cardinal.{u}, StrictMono κ ∧ ∀ n, (κ n).IsInaccessible
```

This asserts the existence of a strictly increasing ω-sequence of inaccessible cardinals. It is used to construct the Grothendieck universe hierarchy for the set-theoretic model. This is the **only** `axiom` declaration in all 240 files under `Metalean/`. It is the same order of assumption as Carneiro's 2019 thesis (which the README cites).

### Other Notes

- **No `sorry` or `admit`** anywhere in the repository (verified by exhaustive grep).
- The initial environment `ClassicalEnv.E` includes classical axioms (`propext`, `Quot.sound`, `Classical.choice`, `Nonempty` choice, etc.) as typed environment entries. The consistency theorem (`Metalean.consistency`) explicitly requires that any extension adds **no further axioms** (`pre.Forall (¬IsAxiom ·)`).
- The normalisation/reification development is `noncomputable` and uses `Classical.epsilon` — this is definitional classical choice, not an additional axiom.
- Builds were **not run**; all status assessments are from source inspection.

---

## Model / Soundness / Completeness Assessment

| Property | Status | Notes |
| :--- | :--- | :--- |
| **Consistency** | PROVED (relative) | `Metalean.consistency` proves `E.Con` for axiom-free extensions of `ClassicalEnv.E`, assuming `exists_inaccessibles`. |
| **Soundness** | PROVED | Domain-theoretic soundness (`Domain.soundness`) and set-theoretic soundness (`Env.Model.soundness`, `SetSemantics.soundness`) both established. |
| **Subject reduction** | PROVED | For weak-head reduction (`WHRed.defeq`, `WHRedS.defeq`). |
| **Normalization** | PROVED | For well-typed open terms via logical relation (`Normalisation.normalisation`). |
| **Uniqueness of typing** | PROVED | `Defeq.uniqTy`. |
| **Injectivity** | PROVED | All type formers (sort, forallE, inductive, quotient). |
| **Semantic model existence** | PROVED (relative) | Set-theoretic model exists assuming `exists_inaccessibles`; domain model is constructive (no additional assumptions). |
| **Completeness of checkers** | NOT ESTABLISHED generally | The slow checker has an execution theorem relating runs to normalization; fast checkers have acceptance (soundness) theorems. No general sound-and-complete checker theorem was identified in the inspected sources. |

**Important caveat:** The consistency result is *relative* to the axiom `exists_inaccessibles` (an ω-sequence of inaccessible cardinals) and to the classical principles built into the initial environment. It is not an absolute consistency proof in ZFC alone.
