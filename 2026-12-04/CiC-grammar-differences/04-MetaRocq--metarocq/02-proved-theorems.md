# MetaRocq — Proved theorems and verification status

**Repository:** `/home/srghma/projects/metarocq` (MetaRocq, formerly MetaCoq)
**Naming note:** `toupdaterepos.nu` also lists `metarocq-Expr`, but there is no top-level clone with that name in `~/projects`; this analysis covers the current `metarocq` clone and the renamed note.
**Commit:** `23018834` ("Nix: the CertiRocq overlays of CertiRocq main")
**Method:** Source inspection of the current clone at HEAD (`git ls-files`, ~480 tracked `.v` files excluding `html/` generated docs). No build or kernel check was run; all statuses below are from reading proofs, not from re-verification. Repo-owned developments are distinguished from dependencies (Stdlib, Equations, ExtLib) — nothing under `theories/` is a dependency checkout.

## Scope

Headline results for the PCUIC/Template metatheory and the SafeChecker, per the assignment: subject reduction, normalization, consistency, soundness/completeness of the verified checker, and axiom/sorry gaps. This is **not** an exhaustive lemma catalog.

## Status table

| Topic | Status | Notes |
| :--- | :--- | :--- |
| Subject reduction (`red`, `red1`, wcbv eval) | **PROVED** | Unconditional modulo `wf Σ` |
| Validity / inversion / generation / principality | **PROVED** | Unconditional modulo `wf Σ` / `wf_ext Σ` |
| Confluence (via parallel reduction) | **PROVED** | `pred1_diamond` + well-scoped confluence |
| Strong normalization of PCUIC | **ASSUMED** | `NormalizationIn` is not proved in the PCUIC/SafeChecker core; the Erasure plugins assert a `Normalization` instance by axiom |
| Normalization theorems (`wh_normalization`, `wcbv_normalization`, …) | **ASSUMED** | Proved *from* `NormalizationIn Σ` + `axiom_free Σ` |
| Canonicity (`pcuic_canonicity`) | **ASSUMED** | Conditional on `NormalizationIn` + `axiom_free` |
| Consistency (`pcuic_consistent`) | **ASSUMED** | Conditional on `NormalizationIn` + `axiom_free` + `wf_ext` |
| SafeChecker conversion soundness/completeness | **PROVED (conditional)** | Proved, but under a `NormalizationIn` section hypothesis; eta cases rest on `with_eta_cheat` axiom |
| SafeChecker reduction machine soundness/completeness | **PROVED (conditional)** | Termination/well-foundedness derived from `NormalizationIn` |
| SafeChecker type inference/checking specs | **PROVED (conditional)** | `check_wf_env_bool_spec`, `typecheck_program` — same `NormalizationIn` dependency |
| Template ↔ PCUIC translation correctness | **PROVED (with axiom gaps)** | Fixpoint cases use axiomatized guard preservation (`fix_guard_trans`) |
| Erasure correctness (`erases_correct`) | **PROVED** | PCUIC wcbv eval → erased eval |
| Typed erasure correctness | **ASSUMED** | Rests on `Axiom fake_normalization` + `Axiom fake_guard_correct` |
| Semantic/set-theoretic model of PCUIC | **ABSENT** | `Translations/standard_model.v` is marked WIP with unsafe termination |

## Headline proved results

### PCUIC metatheory (`MetaRocq.PCUIC`)

- **Subject reduction** — `MetaRocq.PCUIC.PCUICSR.subject_reduction` (`theories/PCUIC/PCUICSR.v:3135`):
  `wf Σ → Σ ;;; Γ |- t : T → red Σ Γ t u → Σ ;;; Γ |- u : T`. Proved by induction on `red` using the single-step lemma `subject_reduction1` (PCUICSR.v:3128). Corollaries `subject_reduction1_closed`, `subject_reduction_closed` (PCUICSR.v:3145–3165). Also `subject_reduction_eval` for weak-head call-by-value evaluation (`theories/PCUIC/PCUICClassification.v:1130`).
- **Validity** — `MetaRocq.PCUIC.PCUICValidity.validity` (`theories/PCUIC/PCUICValidity.v:361`): typing implies the inferred type is well-formed (`isType`).
- **Inversion / generation / principality** — large proved libraries: `theories/PCUIC/PCUICInversion.v`, `PCUICGeneration.v`, `PCUICPrincipality.v` (e.g. `principal_type_ind` PCUICPrincipality.v:365, `typing_leq_term` :445, `typing_eq_term` :748).
- **Confluence** — `MetaRocq.PCUIC.PCUICParallelReductionConfluence.pred1_diamond` (`theories/PCUIC/PCUICParallelReductionConfluence.v:4128`), lifted to well-scoped reduction in `theories/PCUIC/PCUICConfluence.v` (`ws_pred1_diamond` :2730 and the confluence development around it). Unconditional modulo `wf Σ`.

### SafeChecker (`MetaRocq.SafeChecker`) — verified type checker for PCUIC

All of the following are **proved in the source**, but each sits in a section with
`Context {normalization_in : forall Σ, wf_ext Σ -> Σ ∼_ext X -> NormalizationIn Σ}`
(e.g. `theories/SafeChecker/PCUICSafeConversion.v:68`), and the reduction machine's
well-foundedness is *derived from* `NormalizationIn`
(`theories/SafeChecker/PCUICSafeReduce.v:2112`). So they are conditional on the unproved SN assumption:

- **Conversion checker soundness & completeness** — `isconv_sound` / `isconv_complete`
  (`theories/SafeChecker/PCUICSafeConversion.v:6492,6504`) and term-level `isconv_term_sound` /
  `isconv_term_complete` (:6527, :6537): the algorithmic conversion problem `isconv` decides
  `conv_cum` exactly (accept ⇒ convertible; reject ⇒ not convertible).
- **Reduction machine** — `reduce_stack_sound` / `reduce_term_sound` / `reduce_term_complete`
  (`theories/SafeChecker/PCUICSafeReduce.v:1136,1221,1806`) and `hnf_sound` / `hnf_complete`
  (:1841, :1848): weak-head normalization is correct and complete.
- **Type inference / checking** — correctness obligations of `infer`/`bdcheck` in
  `theories/SafeChecker/PCUICTypeChecker.v` (e.g. `infer_type`, `bdcheck` :343, :379);
  principal types for fast retyping: `principal_types`
  (`theories/SafeChecker/PCUICSafeRetyping.v:915`).
- **Whole-program checking** — `check_wf_env_bool_spec`
  (`theories/SafeChecker/PCUICSafeChecker.v:2418`: boolean accept ⇒ well-typed) and
  `typecheck_program` (end of PCUICSafeChecker.v), which also takes `normalization_in` as an
  explicit hypothesis.

### Template ↔ PCUIC translations (`MetaRocq.TemplatePCUIC`)

- `template_to_pcuic` (`theories/TemplatePCUIC/TemplateToPCUICCorrectness.v:2417`) and
  `template_to_pcuic_typing` (:3778): Template-Rocq typing translates into PCUIC typing.
- `pcuic_to_template` (`theories/TemplatePCUIC/PCUICToTemplateCorrectness.v:2663`): PCUIC typing translates back into Template typing.
- **Caveat:** the fixpoint cases of these proofs apply the axioms `fix_guard_trans` /
  `cofix_guard_trans` (TemplateToPCUICCorrectness.v:2002,2008, used at :2618,:2642;
  PCUICToTemplateCorrectness.v:2291,2296; also PCUICExpandLetsCorrectness.v:3146,3151) —
  guard-condition preservation across translation is **assumed, not proved**.

### Erasure (`MetaRocq.Erasure`)

- `erases_correct` (`theories/Erasure/ErasureCorrectness.v:105`): if a well-typed PCUIC term
  evaluates to `v` and erases to `t'`, then the erased term evaluates to some `v'` that `v`
  erases to — erasure preserves call-by-value evaluation. Proved.

## Assumptions and gaps (important)

1. **Strong normalization is never proved.** `MetaRocq.PCUIC.PCUICSN.NormalizationIn`
   (`theories/PCUIC/PCUICSN.v:44`) is a typeclass stating *every well-typed term is
   accessible in `cored Σ Γ`* (i.e. SN), and `Normalization` (:48) lifts it to all `wf_ext`
   environments. **No instance of either exists in the PCUIC/SafeChecker core.** The Erasure and ErasurePlugin developments do declare `fake_normalization` as an axiom and register it as a global instance, so that instance is an assumption rather than a proof. Consequently:
   - `wh_normalization`, `SN_to_WN`, `wcbv_normalization`, `wcbv_standardization`
     (`theories/PCUIC/PCUICNormalization.v:24–155`) — all conditional;
   - `pcuic_canonicity` (`theories/PCUIC/PCUICCanonicity.v:20`) — conditional;
   - `pcuic_consistent` (`theories/PCUIC/PCUICConsistency.v:40`) — the consistency theorem
     (no closed inhabitant of an empty `False` inductive) is **conditional on the unproved
     `NormalizationIn Σ` and `axiom_free Σ`**;
   - the entire SafeChecker correctness edifice (above) is conditional on it.
2. **`with_eta_cheat` axiom** — `theories/SafeChecker/PCUICSafeConversion.v:5891`:
   `Axiom with_eta_cheat : with_eta = true -> forall {A}, A.` It is **actively used** to close
   the eta-conversion proof obligations (lines 5943, 5971–5986, with comments "Clearly false!",
   "Likely true !"). With `with_eta = true` (e.g. `laxest_checker_flags`,
   `theories/Common/config.v:86`) the development derives `False`. The verified conversion
   checker is therefore only correct for `with_eta = false` configurations (the default in
   `strictest_checker_flags` / extraction flags).
3. **Typed erasure axioms** — `theories/Erasure/Typed/Erasure.v:1400,1408`:
   `Axiom fake_guard_correct` (the guard-condition checker is replaced by `fun _ => true` and
   its correctness is axiomatized) and `Axiom fake_normalization : PCUICSN.Normalization`
   (a global axiom instance of SN). The same pattern appears in
   `theories/ErasurePlugin/Erasure.v:1313,1326,1334,1337`, `theories/Erasure/Typed/Extraction.v:170`
   (`assume_env_wellformed`), and `theories/SafeCheckerPlugin/Extraction.v:54`.
4. **Guard-condition checking is axiomatized at several layers**:
   `Axiom guard_checking : GuardChecker` (`theories/Template/Typing.v:637`,
   `theories/PCUIC/PCUICTyping.v:54`) and `Axiom guard_checking_correct : GuardCheckerCorrect`
   (`theories/PCUIC/PCUICGuardCondition.v:59`); plus
   `Axiom assume_wt_template_program : forall p, ∥ wt_template_program p ∥`
   (`theories/Template/TemplateCheckWf.v:68`).
5. **Translation guard preservation** — `fix_guard_trans` / `cofix_guard_trans` axioms listed
   above; `trust_*` axioms for inductive extraction (`theories/Erasure/ERemapInductives.v:150–193`).
6. **Escape-hatch axioms in experiments** — `Axiom todo : string -> forall {A}, A` with an
   `Ltac todo` tactic (`theories/Utils/MRUtils.v:188–189`), used in `theories/Translations/*.v`;
   `Axiom fx : Funext` / `Axiom ua : UA` (`theories/Translations/times_bool_fun.v:375–376`).
   `theories/Translations/standard_model.v` is explicitly marked WIP with `Unset Guard Checking`.
7. **Admitted development** — `theories/Erasure/StepIndex/LogicalRelation.v` contains dozens of
   `admit`s (step-indexed logical relation, a work-in-progress side development not imported by
   other developments). `theories/Translations/param_generous_unpacked.v` also has `admit`s but is
   **excluded from the dune build** (`theories/Translations/dune`: `modules :standard \ param_generous_unpacked`).
8. No `sorry` in the core PCUIC/SafeChecker/TemplatePCUIC proofs themselves; the gaps are the
   typeclass assumption (`NormalizationIn`), the explicit axioms above, and the WIP files.

## Model / soundness / completeness assessment

- **Consistency:** `pcuic_consistent` is proved, but only relative to `NormalizationIn Σ` +
  `axiom_free Σ` + `wf_ext Σ`. Since the core has no proved `NormalizationIn` instance (and the Erasure instance is axiomatic), consistency of PCUIC
  is **not unconditionally established** in this repository. Additionally, the
  `with_eta_cheat` axiom makes the SafeChecker development inconsistent under eta-enabled flags.
- **Soundness:** subject reduction, validity, and erasure correctness are proved unconditionally
  (modulo `wf Σ`); the safe checker is sound *relative to* the PCUIC typing judgment, modulo the
  SN assumption and the eta caveat.
- **Completeness:** the conversion checker (`isconv_complete`) and reduction machine
  (`reduce_term_complete`, `hnf_complete`) are proved complete, again under `NormalizationIn`.
- **Normalization:** only conditional (`NormalizationIn` assumed); no unconditional SN proof.
- **Semantic model:** none exists in the repo (`Translations/standard_model.v` is WIP with unsafe
  termination); no set-theoretic model of PCUIC was found.
