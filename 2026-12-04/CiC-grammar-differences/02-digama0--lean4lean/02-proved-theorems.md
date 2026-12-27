# Lean4Lean — Proved Theorems and Verification Status

**Repository:** `/home/srghma/projects/lean4lean`
**Commit:** `d0d21c1` ("fix: replace the false abstract_eq and instantiate_eq axioms with exact models (#49)")
**Toolchain:** Lean v4.36.0
**Method:** Source inspection only (`git ls-files`, `grep`, reading `.lean` files). No builds or kernel checks were run.

---

## Scope & Method

This note analyzes the **formal metatheory** (`Lean4Lean/Theory/`) and the **verification layer** (`Lean4Lean/Verify/`) of lean4lean. The executable kernel (`TypeChecker.lean`, `Replay.lean`, `Environment/`) operates on the official `Lean.Expr` from Lean's stdlib and is **not** itself a formal development — it is executable Lean code. The metatheory defines a separate simplified syntax `VExpr` (6 constructors: `bvar`, `sort`, `const`, `app`, `lam`, `forallE`) and proves theorems about it.

Statuses used:
- **PROVED** = declaration has an actual proof term in source, no `sorry`/`admit` in that declaration
- **ASSUMED** = `sorry`, `axiom`, or explicit unverified assumption
- **INTENDED** = mentioned only as a goal/comment/README claim
- **ABSENT** = no relevant declaration found

**Important caveat:** Several headline theorems have complete proof terms but **transitively depend on sorried inversion lemmas** (see "Assumptions & Gaps" below). They are marked PROVED* to indicate this.

---

## Status Table

| Area | Status | Details |
|------|--------|---------|
| VExpr de Bruijn machinery (lift/subst/inst/closedness) | **PROVED** | 111 theorems in `Theory/VExpr.lean`, all complete |
| VLevel equivalence & instantiation | **PROVED** | 37 theorems in `Theory/VLevel.lean`, all complete |
| Typing relation basic lemmas (weakening, substitution, monotonicity) | **PROVED** | 118 theorems in `Theory/Typing/Lemmas.lean` |
| Strong typing (`IsDefEqStrong`/`HasTypeStrong`) & stratification | **PROVED** | 47 theorems in `Theory/Typing/Strong.lean` |
| Subject reduction (parallel reduction) | **PROVED*** | `ParRed.hasType` (ChurchRosser.lean:572), `ParRedS.hasType` (:925), `WHRed.hasType` (HeadReduction.lean:119), `WHRedS.hasType` (:245). Depends on sorried `IsDefEqU.forallE_inv_stratified` via `IsDefEqU.forallE_inv`. |
| Church-Rosser (parallel reduction) | **PROVED*** | `ParRed.church_rosser` (ChurchRosser.lean:913), `ParRedS.church_rosser` (:1299). `ParRedS.church_rosser` depends on `NormalEq.parRed` which has 2 sorries (lines 1190, 1209). |
| Uniqueness of typing | **PROVED*** | `IsDefEq.uniq` (UniqueTyping.lean:13). Proof **directly uses** sorried `IsDefEqU.sort_inv` and `IsDefEqU.forallE_inv_stratified`. |
| Type inversion (sort/forallE injectivity) | **ASSUMED** | `IsDefEqU.sort_inv`, `IsDefEqU.forallE_inv_stratified`, `IsDefEqU.sort_forallE_inv` — all `sorry` in `Theory/Typing/Injectivity.lean` |
| Weakening iff (`weakN_iff`) | **ASSUMED** | `IsDefEqU.weakN_iff` — `sorry` in UniqueTyping.lean:174 |
| Strong normalization / termination | **ABSENT** | No proof that well-typed terms have normal forms. `CParRed.exists` (ChurchRosser.lean:714) shows every well-typed term can take one parallel step, but no well-foundedness/termination argument exists. |
| Semantic model (set-theoretic/domain) | **ABSENT** (in Theory/) | No model constructed in `Theory/`. `Experimental/Thierry.lean` and `Thierry2.lean` are partial, axiomatized attempts at Coquand–Huber adequacy — full of `axiom mySorry`, `axiom D`, etc. |
| Consistency proof | **ABSENT** | No proof that the typing relation is consistent. The missing `sort_inv` (sort injectivity) is exactly the kind of lemma needed. |
| Inductive types in metatheory | **ASSUMED** | `VInductDecl.WF := sorry`, `VEnv.addInduct := sorry` (Theory/Inductive.lean:5,7); `addInduct_WF` — `sorry` (Typing/InductiveLemmas.lean:10) |
| Quotient types in metatheory | **PROVED** | `addQuot_WF` and related lemmas in `Theory/Typing/QuotLemmas.lean` (7 theorems) |
| Kernel verification (`Verify/`) | **PARTIAL** | ~900 theorems relating `Lean.Expr` kernel to `VExpr` metatheory, but ~15 sorries (mostly `TrProj`/projection handling) and ~35 axioms in `Verify/Axioms.lean` bridging C++ and Lean implementations |
| Experimental/semantic files | **ASSUMED** | `Experimental/` contains many `axiom` declarations (Thierry.lean, Thierry2.lean, StepIndexed.lean, MoreStepIndexed.lean, SExpr.lean) — exploratory, not part of main development |

---

## Headline Proved Results

### VExpr metatheory (repository-owned, complete)

All in `Lean4Lean/Theory/VExpr.lean` — de Bruijn lifting, substitution, instantiation, closedness. 111 theorems, zero sorries. Examples:
- `VExpr.liftN_liftN` (line ~77): `liftN n2 (liftN n1 e) = liftN (n1+n2) e`
- `VExpr.lift'_inj` (line 877): `e.lift' ρ = e'.lift' ρ ↔ e = e'`
- `VExpr.subst_subst` (line 823): substitution composition
- `VExpr.ClosedN.liftN_eq` (line ~118): closed terms are invariant under lifting

### VLevel (repository-owned, complete)

All in `Lean4Lean/Theory/VLevel.lean` — 37 theorems, zero sorries. Universe level equivalence (`≈`), instantiation (`inst`), well-formedness (`WF`).

### Typing relation lemmas (repository-owned, complete)

`Lean4Lean/Theory/Typing/Lemmas.lean` — 118 theorems. Key results:
- `IsDefEq.weakN` (line 501): weakening under context lifting
- `IsDefEq.instN` (line 634): substitution
- `IsDefEq.mono` (line 386): monotonicity in environment
- `HasType.forallE_inv` (line 787): inversion for forall types
- `IsDefEq.sort_inv_l`/`sort_inv_r` (lines 827, 830): well-formedness of levels in sort judgments
- `Ctx.SubstEq` machinery (lines 901–978): explicit substitution contexts

### Strong typing & stratification

`Lean4Lean/Theory/Typing/Strong.lean` — 47 theorems. Defines `IsDefEqStrong` and `HasTypeStrong` (typing relations with explicit well-formedness premises, enabling inversion by induction):
- `IsDefEq.strong` (line 689): every `IsDefEq` judgment lifts to `IsDefEqStrong` (for `Ordered env` + well-formed context)
- `IsDefEqStrong.defeq` (line 185): `IsDefEqStrong` implies `IsDefEq`
- `HasTypeStrong.stratify` (line 885): strong typing can be stratified by a natural number index
- `IsDefEq.subst` (line 1161), `HasType.subst` (line 1166): substitution for the strong relations

### Subject reduction (proved modulo sorries)

`Lean4Lean/Theory/Typing/ChurchRosser.lean`:
- `ParRed.hasType` (line 572): if `Γ ⊢ e ≫ e'` (parallel reduction) and `Γ ⊢ e : A`, then `Γ ⊢ e' : A`
- `ParRedS.hasType` (line 925): same for reflexive-transitive closure `≫*`
- `Lean4Lean/Theory/Typing/HeadReduction.lean`:
- `WHRed.hasType` (line 119): subject reduction for weak head reduction
- `WHRedS.hasType` (line 245): same for `⤳*`
- `StRed.defeq` (line 363): strong reduction preserves definitional equality

**Caveat:** These proofs use `IsDefEqU.forallE_inv` (Injectivity.lean:26), which depends on the sorried `IsDefEqU.forallE_inv_stratified` (Injectivity.lean:21). So subject reduction is proved **conditional on** that unproven lemma.

### Church-Rosser (proved modulo sorries)

`Lean4Lean/Theory/Typing/ChurchRosser.lean`:
- `ParRed.church_rosser` (line 913): if `Γ ⊢ e ≫ e₁` and `Γ ⊢ e ≫ e₂` with `Γ ⊢ e : A`, then `∃ e₁' e₂', Γ ⊢ e₁ ≫ e₁' ∧ Γ ⊢ e₂ ≫ e₂' ∧ Γ ⊢ e₁' ≡ₚ e₂'`
- `ParRedS.church_rosser` (line 1299): Church-Rosser for `≫*` (reflexive-transitive closure), producing a `CRDefEq` (common reduct up to `NormalEq`)

**Caveat:** `ParRedS.church_rosser` uses `NormalEq.parRed` (line 1178) which contains **two sorries** at lines 1190 and 1209 (cases involving `extra` definitional equalities — user-defined rewrite rules).

### Determinism of reduction & type inference

`Lean4Lean/Theory/Typing/HeadReduction.lean`:
- `WHRed.determ` (line 174): weak head reduction is deterministic (`e ⤳ e₁` and `e ⤳ e₂` implies `e₁ = e₂`)
- `WHRedS.determ` (line 269): same for `⤳*`
- `InferType.determ` (line 534): type inference is deterministic (`e ▷ A` and `e ▷ A'` implies `A = A'`)
- `InferTypeS.determ` (line 681): same for `▷*`

### Uniqueness of typing (proved modulo sorries)

`Lean4Lean/Theory/Typing/UniqueTyping.lean`:
- `IsDefEq.uniq` (line 13): if `Γ ⊢ e₁ ≡ e₂ : A` and `Γ ⊢ e₂ ≡ e₃ : B`, then `∃ u, Γ ⊢ A ≡ B : .sort u` (types are unique up to definitional equality)
- `IsDefEq.uniqU` (line ~117): corollary for `IsDefEqU`
- `isDefEq_iff` (line ~121): characterizes `IsDefEq` in terms of `HasType` + `IsDefEqU`

**Caveat:** The proof of `IsDefEq.uniq` **directly calls** `IsDefEqU.sort_inv` (sorried, Injectivity.lean:12) and `IsDefEqU.forallE_inv_stratified` (sorried, Injectivity.lean:21) at multiple points. So uniqueness of typing is proved **conditional on** those unproven inversion lemmas.

---

## Assumptions & Gaps

### Sorried theorems in `Theory/` (repository-owned metatheory)

| Declaration | File:Line | What it states |
|-------------|-----------|----------------|
| `IsDefEqU.sort_inv` | Injectivity.lean:12 | `sort u ≡ sort v` implies `u ≈ v` (sort injectivity) |
| `IsDefEqU.forallE_inv_stratified` | Injectivity.lean:21 | Injectivity of `forallE` for stratified typing judgments |
| `IsDefEqU.sort_forallE_inv` | Injectivity.lean:34 | `¬ (sort u ≡ forallE A B)` (sorts and pis are distinct) |
| `IsDefEqU.weakN_iff` | UniqueTyping.lean:174 | Weakening is an **iff** (only one direction proved) |
| `NormalEq.parRed` (2 cases) | ChurchRosser.lean:1190, 1209 | Simulation of `extra` (user rewrite) steps by parallel reduction |
| `addInduct_WF` | InductiveLemmas.lean:10 | Adding an inductive declaration preserves `Ordered` |
| `VInductDecl.WF` | Inductive.lean:5 | Well-formedness of inductive declarations — **defined as `sorry`** |
| `VEnv.addInduct` | Inductive.lean:7 | Adding inductives to environment — **defined as `sorry`** |

### Axioms in `Verify/` (kernel verification layer)

`Lean4Lean/Verify/Axioms.lean` contains ~35 `axiom` declarations bridging the C++ Lean kernel implementation with Lean reimplementations. Examples:
- `instantiateN_eq` (line 452): models C++ `Expr.instantiate` with a Lean one-pass function
- `abstractN_eq` (line 510): models C++ `Expr.abstract`
- `normalize_eq` (line 257): `normalize = Total.normalize`
- `mkData_eq`, `mkAppData_eq`: `MData` operations
- `looseBVarRange_eq`, `replace_eq`, `liftLooseBVars_eq`, `lowerLooseBVars_eq`, `eqv_eq`, `equal_eq`, etc.

These are **intentional axioms** — the C++ code cannot be proven equal to Lean code within Lean. The HEAD commit (`d0d21c1`) specifically fixed two **false** axioms (`abstract_eq`, `instantiate_eq`) by replacing them with correct models (`abstractN_eq`, `instantiateN_eq`).

### Sorries in `Verify/` (kernel verification layer)

~15 sorries, mostly around `TrProj` (projection translation not yet handled):
- `Verify/Typing/Expr.lean:68`: `TrProj` defined as `sorry`
- `Verify/Typing/Lemmas.lean`: 7 sorries related to `TrProj` weakening/substitution
- `Verify/TypeChecker/InferType.lean:397`, `Reduce.lean:161`, `IsDefEq.lean:235,492`, `WHNF.lean:8`: checker correctness gaps
- `Verify/Environment.lean:235`: inductive declaration handling — `sorry`

### Experimental/ directory

Contains exploratory files with many axioms (`Thierry.lean`, `Thierry2.lean`, `StepIndexed.lean`, `MoreStepIndexed.lean`, `SExpr.lean`). These are **sandbox** formalizations of semantic ideas (Coquand–Huber adequacy, step-indexed logical relations) and are not part of the main verified development. They contain `axiom mySorry : α` and numerous other axioms.

---

## Model / Soundness / Completeness Assessment

### Consistency
**ABSENT.** No proof that the typing relation is consistent (e.g., that `False` is not derivable, or that `sort u` is not definitionally equal to `sort v` for `u ≉ v`). The sorried `IsDefEqU.sort_inv` is precisely a consistency-adjacent lemma (sort injectivity). Without it, uniqueness of typing is not fully established, and consistency does not follow.

### Soundness
**PARTIAL / CONDITIONAL.** Subject reduction is proved (modulo sorries) for the `VExpr` metatheory. However:
1. It depends on sorried inversion lemmas (`forallE_inv_stratified`, `sort_inv`)
2. It is proved for `VExpr`, **not** for the executable `Lean.Expr` kernel — the connection is via the `Verify/` translation layer, which itself has ~15 sorries
3. No semantic soundness (existence of a model) is proved

### Completeness
**ABSENT.** No completeness result (e.g., that the typing relation is complete with respect to some algorithm or semantics) is proved.

### Semantic model
**ABSENT** in the main `Theory/` directory. The `Experimental/Thierry.lean` and `Thierry2.lean` files attempt a partial formalization of Coquand & Huber's "Adequacy Theorem for Dependent Type Theory" (a domain-theoretic model), but they are:
- Explicitly exploratory ("This might be useful for others, I just wanted to make sure I understood the monotonicity theorem right")
- Full of axioms (`axiom mySorry : α`, `axiom D : Type`, `axiom DF.OK`, etc.)
- Not connected to the main `VExpr` metatheory

No set-theoretic or domain-theoretic model of the type theory exists in the repository-owned formal development.

### Normalization
**ABSENT.** No strong normalization (termination) proof. The `StRed` (strong reduction) relation in `HeadReduction.lean` defines reduction to normal form, and `WHNF` characterizes weak head normal forms, but there is no proof that every well-typed term **has** a normal form (i.e., no termination/well-foundedness argument). `CParRed.exists` shows every well-typed term can take at least one parallel reduction step, but this does not imply termination.

---

## VExpr Metatheory vs. Executable Lean.Expr Kernel

| Aspect | `VExpr` (metatheory) | `Lean.Expr` (executable kernel) |
|--------|---------------------|--------------------------------|
| Location | `Lean4Lean/Theory/VExpr.lean` | Lean stdlib (`import Lean`) |
| Constructors | 6: `bvar`, `sort`, `const`, `app`, `lam`, `forallE` | 12: plus `fvar`, `mvar`, `letE`, `lit`, `mdata`, `proj` |
| Free variables | None (de Bruijn only, explicit `List VExpr` contexts) | `FVarId` + `LocalContext` |
| Metavariables | None | `MVarId` |
| Let-bindings | None (beta-reduced away) | `letE` |
| Literals/projections | None | `lit`, `proj`, `mdata` |
| Formal theorems | ~500 theorems across `Theory/` | Executable code, no formal proofs about itself |
| Connection | Translated to via `Verify/Typing/TrTerm.lean` (`TrExprS`) | Verified against via `Verify/` layer (~900 theorems, ~15 sorries, ~35 axioms) |

The `Verify/` layer defines a translation `TrExprS` from `Lean.Expr` to `VExpr` and proves that the executable kernel's behavior corresponds to the metatheory's typing judgments. This verification is **partial**: projections (`proj`) are not yet handled (`TrProj` is `sorry`), inductive declarations are not yet handled, and several checker correctness lemmas are sorried.

---

## Summary

lean4lean has a substantial, mostly-proved metatheory for a simplified `VExpr` syntax: de Bruijn machinery, typing lemmas, strong typing with stratification, subject reduction, Church-Rosser, and determinism results all have complete proof terms. However, the **critical inversion lemmas** (`sort_inv`, `forallE_inv_stratified`, `sort_forallE_inv`) are sorried, which means uniqueness of typing, subject reduction, and Church-Rosser are all **proved conditional on unproven assumptions**. There is **no strong normalization proof**, **no semantic model**, and **no consistency proof**. The kernel verification layer (`Verify/`) relates the executable `Lean.Expr` kernel to the `VExpr` metatheory via ~900 theorems but has ~15 sorries (mostly projections and inductives) and ~35 intentional axioms bridging C++ and Lean.
