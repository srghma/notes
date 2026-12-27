# Rocq4All: Proved Theorems and Verification Status

**Repository:** `/home/srghma/projects/Rocq4All` (MetaRocq fork)
**Commit:** `e63fe9e33` ("Add Théo Stoskopf to scientific contributors")
**Scope/method:** Source inspection of the current clone at HEAD. `git ls-files` used to exclude `.git`, build artifacts, and dependency checkouts. No build or kernel check was run; all statuses are from reading source. **The theorem list below is NON-EXHAUSTIVE** — the repository contains ~1,409 `.v` files and ~30,839 `Theorem`/`Lemma` declarations; only headline results are listed.

## Repository scale

| Directory | `.v` files | Role |
|---|---|---|
| `setmodel/` | 503 | Set-theoretic model of the kernel (consistency) |
| `safechecker/` | 495 | Verified type checkers (soundness + completeness) |
| `pcuic/` | 213 | Annotated PCUIC syntax, typing, conversion, normal forms |
| `export/` | 59 | Verified NDJSON import/export, Lean translation |
| `utils/` | 55 | Shared utilities |
| `template/` | 35 | Template AST, quoting plugin |
| `common/` | 31 | Environments, universes |
| `pipeline/` | 13 | Extracted executable driver |
| `tools/` | 5 | Lean importer, build helpers |

## Status table

| Result | Status | Notes |
|---|---|---|
| Set-model consistency (no closed `forall P : SProp, P` / `forall P : Prop, P`, no empty inductive inhabitant) | **PROVED** (relative to an IZFU model) | `Module Consistency (Z : IZFU) : ConsistencySig` — relative consistency, nothing postulated globally |
| Core model soundness (`model_sound_rec`) | **PROVED** | Abstract in inductive types; three boundary records as parameters |
| Consistency without inductive types (`consistency_no_inductives`) | **PROVED** | At any guard, axiom-free |
| Direct kernel soundness (`check_template_kernel_environment_sound`) | **PROVED** (under `direct_kernel_assumptions`) | Depends on 3 assumed metatheory properties |
| Direct kernel completeness (`check_template_kernel_environment_complete`) | **PROVED** (under `direct_kernel_assumptions`) | Same assumptions |
| Term-level soundness (`infer_template_direct_sound`) | **PROVED** (under certificate assumptions) | Certificate bundles injectivity/normalization/comparison |
| Term-level completeness (`infer_template_direct_guarded_complete`) | **PROVED** (under certificate assumptions) | Same |
| Untyped conversion soundness (`untyped_checker_sound`) | **PROVED** | One-context, almost-untyped checker |
| Untyped conversion completeness (`untyped_complete`) | **PROVED** (under `wfΣ hInj hHeads hNorm hComparison`) | Section hypotheses |
| Cumulativity conversion soundness (`template_cumul_sound`) | **PROVED** | Two-context Template conversion |
| Conversion = normal-form comparison (`certified_normal_comparison_iff_from_injectivity`) | **PROVED** (under injectivity + normalization assumptions) | The equivalence itself is proved; its premises are assumed |
| Export round-trip (`parse_print_env_canon`, `print_env_injective`) | **PROVED** | Parser/printer inversion |
| Extracted entry point soundness (`run_unified_main_sound`) | **PROVED** (under certificate assumptions) | Unified Rocq+Lean pipeline |
| Normalization (`DeepNormalizationIn`) | **ASSUMED** | `Class` defined at PCUICNormalCertificate.v:1114; never proved in repo |
| Type-constructor injectivity (`DeepTypeCtorInjStatement`) | **ASSUMED** | `Definition` at PCUICNormalInjectivity.v:117; never proved in repo |
| Declarative neutral injectivity (`DeclarativeComparisonInjectivity`) | **ASSUMED** | `Record` at PCUICNormalComparisonInduction.v:49; never proved in repo |
| Logical-relations proof of normalization/injectivity | **INTENDED** | README "Metatheory" section; planned, not started |
| Full Rocq guard condition justification | **INTENDED** | Ongoing research (Lamiaux et al. 2027); self-check uses unsafe guard |
| Subject reduction / type safety as named theorem | **ABSENT** | Not found as a headline declaration; metatheory is "straightforward" on annotated syntax per README |
| `sorry` tactic / `admit` tactic / `Conjecture` | **ABSENT in the lexical source scan** | Zero occurrences found across the 1,409 `.v` files; this is not a build or an independent exhaustive proof audit |

## Headline proved results (non-exhaustive)

### Set-theoretic model (consistency)

All consistency results are **relative to a model `Z` of the module type `IZFU`** (intuitionistic ZF with universes, `setmodel/theories/Core/SetTheory.v:22`). The `Parameter`/`Axiom` declarations inside `Module Type IZFU` are an *interface specification*, not postulated global axioms — the source comment states: "It is a module type and not a list of global axioms, so the consistency theorem is relative to it and nothing is postulated."

- `ModelSound.model_sound_rec` — `setmodel/theories/Core/ModelSound.v:4635`
  Core soundness: typing is sound for the set interpretation, given `genv_ok g`, `const_interp`, `decl_facts`, `ind_fix_interp`. Abstract in inductive types and guard.
- `ModelNoInductives.consistency_no_inductives` — `setmodel/theories/Core/ModelNoInductives.v:597`
  No closed term of type `forall P : s, P` (propositional `s`) in an axiom-free, well-formed environment checked with the criterion rejecting every inductive block.
- `ModelBlocks.env_model_wf` — `setmodel/theories/Inductive/ModelBlocks.v:1272`
  Every well-formed environment of supported mutual blocks has a model, under `GuardShape` (structural guard) and `PositivityShape`.
- `ModelNestedEnv.nested_env_model` — `setmodel/theories/Legacy/ModelNestedEnv.v:1282`
  Legacy encoding: every environment whose nested blocks the compiler accepts has a model.
- `NestedEnvConsistency.checked_consistency_gen` — `setmodel/theories/Legacy/NestedEnvConsistency.v:47`
  Consistency for environments accepted by the legacy nested encoding.
- `Consistency.Consistency (Z : IZFU) : ConsistencySig` — `setmodel/theories/Consistency.v:76`
  Implements the `ConsistencySig` interface (`sprop_consistency`, `prop_consistency`, `empty_inductive`) for every model `Z` of IZFU.
- `CheckerConsistency.CheckerConsistency (Z : IZFU) <: CheckerConsistencySig` — `setmodel/theories/CheckerConsistency.v:266`
  Checker-level consistency corollary at the judgement `wf Σ`.
- Variants: `ConsistencyAxioms`, `ConsistencyEM` (excluded middle), `ConsistencyAC` (excluded middle + choice) — same pattern, instantiated in `setmodel/theories/Assumptions.v`.

### Safe checkers (soundness and completeness)

All checker correctness theorems take a **certificate** argument bundling the assumed metatheory. The bundle is `direct_kernel_assumptions` (`safechecker/theories/template-typechecker/TemplateDirectInductiveCorrectness.v:279-283`):

```coq
Record direct_kernel_assumptions ... : Prop := {
  kernel_injectivity : forall Σ, wf Σ -> ∥ DeepTypeCtorInjStatement Σ ∥;
  kernel_normalization : forall Σ, wf Σ -> ∥ TypingCertificates.DeepNormalizationIn Σ ∥;
  kernel_comparison : forall Σ, wf Σ -> ∥ DeclarativeComparisonInjectivity Σ ∥
}.
```

- `TemplateDirectCheck.infer_template_direct_sound` — `safechecker/theories/template-typechecker/TemplateDirectCheck.v:1447`
  If `infer_template_direct ... = Some A`, then the raw term is the erasure of a well-typed annotated term. (Under certificate.)
- `TemplateDirectCheckCompleteness.infer_template_direct_guarded_complete` — `safechecker/theories/template-typechecker/TemplateDirectCheckCompleteness.v:1812`
  If `Σ ⨾ Γ ⊢ t : A`, the guarded checker accepts `trans t` and returns a type `T` convertible to `A`. (Under certificate.)
- `TemplateDirectKernelEnvironment.check_template_kernel_environment_sound` — `safechecker/theories/environment-checker/TemplateDirectKernelEnvironment.v:298`
  If the environment checker accepts, the environment is `wf` under the uniform comparison positivity criterion and is the translation of a well-formed annotated environment. (Under certificate.)
- `TemplateDirectKernelCompleteness.check_template_kernel_environment_complete` — `safechecker/theories/environment-checker/TemplateDirectKernelCompleteness.v:402`
  Every well-formed environment (under the criterion, fixpoint-free with decreasing openings) is accepted. (Under certificate.)
- `UntypedRecursiveSoundness.untyped_checker_sound` — `safechecker/theories/almost-untyped-template-checker/UntypedRecursiveSoundness.v:241`
  If the untyped conversion returns `Some true`, the terms are declaratively convertible. (No normalization/injectivity assumptions for this direction.)
- `UntypedRecursiveCompleteness.untyped_complete` — `safechecker/theories/almost-untyped-template-checker/UntypedRecursiveCompleteness.v:437`
  The untyped conversion terminates and returns `true` iff the terms are convertible. (Under `wfΣ hInj hHeads hNorm hComparison` section hypotheses.)
- `TemplateConversionCumulSound.template_cumul_sound` — `safechecker/theories/template-cumulativity-checker/TemplateConversionCumulSound.v:250`
  Soundness of two-context cumulative Template conversion.
- `TemplateNestedExportPipeline.run_unified_main_sound` — `safechecker/theories/pipeline/TemplateNestedExportPipeline.v:72`
  The extracted unified entry point (Rocq + Lean input) only accepts files whose declarations form a well-formed environment. (Under certificate.)

### Conversion as normal-form comparison

- `PCUICNormalComparisonEquivalence.certified_normal_comparison_iff_from_injectivity` — `pcuic/theories/Conversion/PCUICNormalComparisonEquivalence.v:122`
  Two terms of type `A` are convertible iff their deep normal forms are equal. **Proved under** `DeepNormalizationIn`, `DeepTypeCtorInjStatement`, and `DeclarativeComparisonInjectivity` — all assumed, none proved.

### Verified import/export

- `ExportJsonEnv.parse_print_env_canon` — `export/theories/ExportJsonEnv.v:883`
  Printing an environment and parsing the result gives the environment back (up to universe-set representation).
- `ExportJsonEnv.print_env_injective` (corollary) — `export/theories/ExportJsonEnv.v:997`
  Printing is injective.
- `ImportUnified.dialects_disjoint` — `export/theories/ImportUnified.v:102`
  No file is accepted by both the Rocq and Lean parsers.

## Assumptions and gaps

### Assumed metatheory (never proved in this repository)

Three properties are stated as definitions/classes/records and used as hypotheses throughout; **no proof of any of them exists in the repo**:

1. **`DeepTypeCtorInjStatement`** — `pcuic/theories/Conversion/PCUICNormalInjectivity.v:117`
   Injectivity of type constructors: convertible weak-head normal types have constructor agreement.
2. **`DeepNormalizationIn`** — `pcuic/theories/Conversion/PCUICNormalCertificate.v:1114`
   Normalization: every typed term has a certified deep normal form at a supplied sort.
3. **`DeclarativeComparisonInjectivity`** — `pcuic/theories/Conversion/PCUICNormalComparisonInduction.v:49`
   Declarative neutral injectivity and coinductive constructor injectivity.

These are bundled into `direct_kernel_assumptions` and threaded through every checker soundness/completeness theorem as certificate fields. The README ("Metatheory" section) and `PLAN.md` ("Open" section) both explicitly state these are assumed and that a logical-relations proof is planned.

### Axiom/Parameter audit

- **Zero** `sorry`, `admit` (tactic), or `Conjecture` occurrences found in the lexical scan of the 1,409 `.v` files (not a build or independent exhaustive audit).
- **`Axiom todo : string -> forall {A}, A.`** — `utils/theories/MRUtils.v:189`. A global "placeholder" axiom (extracted to OCaml `failwith`). The audit found a use in a test fixture at `setmodel/tests/Legacy/ModelNestedBornChecksTests.v:51-52`; no use in a headline theorem proof was identified.
- **`Module Type` interfaces, not global axioms:** The `Parameter`/`Axiom` declarations in `setmodel/theories/Core/SetTheory.v` (IZFU, IZFU_EM, IZFU_AC) and `setmodel/theories/ConsistencySpec.v` (ConsistencySig and variants) and `common/theories/Environment.v` (Term) are inside `Module Type` blocks — they specify interfaces that implementations must provide. The consistency theorems are *relative* to these interfaces (`Module Consistency (Z : IZFU) : ConsistencySig`), not proved from postulated global axioms.
- **`Variable`/section hypotheses:** The checker completeness proofs use section `Context`/`Variable` bindings for `wfΣ`, `hInj`, `hHeads`, `hNorm`, `hComparison` — these are the assumed metatheory properties above, made explicit as section parameters.

### Known limits (from README and PLAN.md)

- The set model does not justify every mutual inductive type Rocq accepts; cofixpoints, primitive values, and non-safe axioms are excluded (`only_supported` / `axiom_free` side conditions).
- The extracted checker uses `lean_template_guard` for Lean input; its additional constructor/list cases still require typing obligations for the model. Rocq self-checking uses the shape-only guard (unsafe guard).
- Cumulative inductive types (Rocq's `Prop ≤ Type` cumulativity) and template polymorphism are **not supported**.
- Verified erasure and extraction of MetaRocq have not been ported.
- Universal termination of the nested run without the fixfree restriction is not claimed; refusals of non-fixfree blocks are incompleteness.

## Model / soundness / completeness assessment

- **Consistency:** Proved *relative* to a model of IZFU (intuitionistic ZF with universes). The development does not postulate IZFU's consistency; it proves "if there is a model of IZFU, then the type theory is consistent." Variants with excluded middle and choice are also provided. This is a standard relative-consistency result.
- **Soundness of safe checkers:** Proved, but **conditional** on the three assumed metatheory properties (normalization, type-constructor injectivity, declarative injectivity). The soundness direction of the untyped one-context converter (`untyped_checker_sound`) does not need normalization/injectivity.
- **Completeness of safe checkers:** Proved, **conditional** on the same three assumptions plus well-formedness. The untyped completeness proof also uses these as section hypotheses.
- **Normalization / strong normalization:** **Assumed, not proved.** `DeepNormalizationIn` is a typeclass with no instance in the repo. The README states logical relations are planned.
- **Subject reduction / type safety:** Not found as a named headline theorem. The annotated PCUIC syntax is designed so that metatheory is "straightforward"; basic properties (uniqueness of typing, boundary lemmas) are proved, but a standalone subject-reduction theorem was not identified in this inspection.
- **Semantic model:** Exists and is proved sound (`model_sound_rec`), but parameterized by an arbitrary IZFU model and by boundary records for inductive types. The Inductive layer instantiates these for structural fixpoints and supported mutual blocks.

## Non-exhaustive notice

This list covers headline results only. The repository contains ~30,839 `Theorem`/`Lemma` declarations across 1,409 `.v` files. Counts by directory (Theorem+Lemma declarations): `setmodel` ~12,376; `safechecker` ~8,149; `pcuic` ~5,505; `export` ~2,048; `common` ~1,570; `utils` ~887; `template` ~225. Many lemmas are supporting results for the checker algorithms, the set model, and the export format. A full enumeration was not attempted.
