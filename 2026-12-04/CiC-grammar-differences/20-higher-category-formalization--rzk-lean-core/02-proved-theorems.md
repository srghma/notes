# Proved theorems, assumptions, and metatheory

## Scope and method

Analyzed `/home/srghma/projects/rzk-lean-core` at HEAD **`b017fae`** (default `git rev-parse --short HEAD`), full commit
`b017fae595653e6cd4f664c2736227493cb62194`. The inventory uses `git ls-files` and excludes dependencies and build artifacts. The root package has no external Lake packages; `Bridge` is a separate downstream package with its own external pins.

The counts below are **lexical declaration counts**, including `theorem`, `lemma`, `example`, and local examples; they are not counts of distinct kernel theorems. The headline list is **non-exhaustive**.

### Status vocabulary

- **PROVED**: an actual Lean proof declaration in the root development, with any explicit hypotheses stated. Conditional results are not unconditional model-existence results.
- **ASSUMED / hypothesis**: a structure field, parameter, or explicit external-assumption mechanism that is not discharged by the development. This is different from a literal `sorry`.
- **INTENDED / open**: mentioned in README, comments, or roadmap only; not a proved theorem here.
- **UNVERIFIED**: source is present in `Bridge`, but that separate package was not built in this audit.

## Inventory and verification status

| Directory/group | Tracked Lean files | Lexical theorem-like declarations | Literal `sorry` | Textual `?_` |
|---|---:|---:|---:|---:|
| root | 4 | 1 | 0 | 0 |
| `Bridge` root | 1 | 0 | 0 | 0 |
| `Bridge/RzkBridge` | 124 | 1682 | 0 | 441 |
| `Bridge/tests` | 69 | 854 | 0 | 155 |
| `RzkCore` | 93 | 1357 | 0 | 271 |
| `RzkSource` | 68 | 306 | 0 | 65 |
| `Semantics` | 33 | 511 | 0 | 85 |
| `tests` | 154 | 1405 | 0 | 57 |
| `tools` | 4 | 0 | 0 | 0 |
| **Total** | **550** | **6116** | **0** | **1074** |

The `?_` column counts textual holes, **not** `sorry` tokens. A probe confirmed that `exact ?_` leaves an unsolved goal, whereas a completed `refine ?_` proof checks; the successful root build is therefore evidence that holes in the built root libraries were discharged, not that they are sorryed.

| Check | Result |
|---|---|
| `lake --wfail build` in an isolated `git archive HEAD` copy | **PASS**, 201 jobs |
| `lake --wfail build rzk-check` in that copy | **PASS**, 178 jobs |
| `lake env lean -DwarningAsError=true tests/soundness/initial.lean` | **PASS**; inspected `#print axioms` output contained only standard Lean axioms (`propext`, `Classical.choice`, `Quot.sound`) |
| 158 tracked test/tool Lean files checked individually | **156 PASS**; 2 intentional negative fixtures failed with their expected diagnostics |
| The two negative fixtures | `tests/soundness/cases/RejectSelfMembership.lean` and `RejectShortStack.lean`; expected rejection is recorded in `tests/soundness/manifest.json:281-311` |
| `Bridge` package | **NOT BUILT / UNVERIFIED** in this audit; no Bridge `.lake` or sibling `lean-formalizations` checkout was available |

No original-repository build was run: it would have created `.lake`, violating the read-only constraint. The original clone remained clean.

## Cubical foundation

**Not de Morgan CTT.** `RzkCore/Cube.lean` has product-based cubes (`unit`, `interval`, `prod`) and no base negation/reversal constructor. `RzkCore/LatticeInterval.lean` specifies bounded distributive lattices with a directed totally ordered sublattice and no negation field. `RzkCore/C1/Shape.lean` adds meet/join and `ShapeTuple.diagonal`, so the shape/lattice layer has cartesian/distributive-lattice structure, but the base interval is directed and the overall development is a Riehl–Shulman shape/tope presentation with separate modal `op` duality. It should not be labeled either pure de Morgan CTT or pure standard cartesian CTT. Also, “CCTT” in `Semantics/CCTT.lean` means comprehension-category semantics, not Cartesian Cubical Type Theory.

## Headline PROVED results (non-exhaustive)

### Core cubes, topes, and interval checkers

- **Cube typing and substitution.** `RzkCore.inferCubeType_sound` (`RzkCore/Cube.lean:74`), `RzkCore.inferCubeType_complete` (`:128`), `RzkCore.checkCubeTyping_sound` (`:140`), and `RzkCore.checkCubeTyping_complete` (`:146`) prove the executable checker’s soundness/completeness interfaces. `RzkCore.CubeTyping.unique` (`:152`) proves uniqueness. `RzkCore.CubeTyping.subst` (`:182`), `RzkCore.CubeTerm.subst_id` (`:236`), and `RzkCore.CubeTerm.subst_comp` (`:245`) prove cube typing/substitution laws; these are not a full subject-reduction theorem for `Expr`.
- **Tope certificates.** `RzkCore.TopeEntails.subst` (`RzkCore/Tope.lean:191`), `RzkCore.verifyTopeCert_sound` (`:462`), `RzkCore.verifyTopeCert_sorted` (`:468`), and `RzkCore.verifyTopeCert_subst` (`:605`) prove certificate soundness, sortedness, and substitution stability. Concrete witnesses include `RzkCore.TopeTests.simplex2LowerBoundary_entails` (`:637`), `RzkCore.TopeTests.endpointContradiction_entails` (`:690`), and `RzkCore.TopeTests.orderedSquare_check` (`:737`). The endpoint contradiction is a local result, not global consistency.
- **Interval-order search.** `RzkCore.IntervalOrderSearch.search_sound` (`RzkCore/IntervalOrderSearch.lean:327`), `RzkCore.IntervalOrderSearch.search_complete` (`:345`), `RzkCore.IntervalOrderSearch.search_none_iff` (`:352`), and `RzkCore.IntervalOrderSearch.search_entails` (`:370`) prove soundness/completeness for the finite interval-order search, not for the full tope logic.
- **Mixed bounded-distributive-lattice interval.** `RzkCore.MixedInterval.Rule.sound` (`RzkCore/LatticeInterval.lean:228`), `RzkCore.MixedInterval.verify_sound` (`:335`), and `RzkCore.MixedInterval.Entails.subst` (`:352`) prove soundness and substitution relative to `MixedInterval.Model`. `RzkCore.MixedInterval.Square.no_cover` (`:415`) and `RzkCore.MixedInterval.Square.rejected` (`:423`) are proved negative/separating results; `RzkCore.MixedInterval.incl_inf` (`:447`), `RzkCore.MixedInterval.incl_sup` (`:453`), and `RzkCore.MixedInterval.directed_cover` (`:506`) prove inclusion/directed-cover facts. The lattice checker makes no general completeness claim.

### C1 shapes and certified replay

- **Shape and chain algebra.** `RzkCore.C1.IntervalExpr.eval_mono` (`RzkCore/C1/Shape.lean:52`), `RzkCore.C1.ShapeTuple.comp_assoc` (`:101`), `RzkCore.C1.Chain.map_comp` (`:138`), and `RzkCore.C1.Chain.map_diagonal` (`:147`) prove monotonicity, composition, and diagonal-chain facts. `RzkCore.C1.Tope.Entails.subst` (`RzkCore/C1/Entails.lean:92`) proves substitution, and `RzkCore.C1.Tope.checkEntails_eq_true_iff` (`:303`) proves the Boolean chain-decision interface.
- **Explicit C1 replay.** `RzkCore.C1.Verify.verify_sound` (`RzkCore/C1/Verify.lean:726`), `RzkCore.C1.Verify.verify_complete` (`:824`), `RzkCore.C1.Verify.verifyTyping_complete` (`:837`), and `RzkCore.C1.Verify.verify_iff_decorated` (`:889`) prove the stated replay interfaces. The file explicitly says this replay has no proof search, normalization, or parser (`RzkCore/C1/Verify.lean:48`). `RzkCore.C1.Check.synthLineApplication_complete` (`RzkCore/C1/Check.lean:1176`) and `RzkCore.C1.Check.synthLineApplication_sound` (`:1205`) prove the stated line-application interface.

### Universes, declarations, and modal duality

- **Bounded universe/scope facts.** `RzkCore.Derivable.no_univ_self` (`RzkCore/Bounded.lean:98`), `RzkCore.Derivable.univMember_bounds` (`:85`), `RzkCore.Derivable.univForm_bound` (`:103`), and `RzkCore.CheckedContext.checkScope` (`:42`) prove bounded universe and scope facts. They do not prove global consistency of the full language.
- **Declaration/replay correctness.** `RzkCore.checkDeclarations_sound` (`RzkCore/Declarations.lean:280`), `RzkCore.CheckedHistory.reports` (`:401`), `RzkCore.FullVerify.closed_sound` (`RzkCore/FullVerify.lean:352`), and `RzkCore.Verify.run_sound` (`RzkCore/Verify.lean:407`) prove checked-history and closed-replay interfaces. `closed_sound` uses `run []`, so its closed result excludes external assumptions (`RzkCore/FullVerify.lean:352-354`).
- **Modal involution/duality.** `RzkCore.Modal.Point.flip_flip` (`RzkCore/ModalContext.lean:801`), `RzkCore.Modal.Atom.inv_inv` (`:819`), `RzkCore.Modal.Guard.inv_inv` (`RzkCore/ModalElimination.lean:86`), and `RzkCore.Modal.Point.bit_flip` (`RzkCore/ModalElimination.lean:29`) prove modal involution/Boolean-flip facts. These are not de Morgan interval laws.

### Conditional semantics and frontend correspondence

- **Fundamental lemma.** `Semantics.Initial.Evaluation.fundamental` (`Semantics/Fundamental.lean:123`) is proved **conditionally** on explicit `Evaluation`, `Operations.Laws`, and `ProductComparison` structures. It is a fundamental lemma for the current `Derivable` rules, not an unconditional concrete-model existence theorem.
- **Presentation soundness and stability.** `Semantics.Initial.Presentation.sound` (`Semantics/CoreSoundness.lean:185`), `Semantics.Initial.Presentation.pullTerm` (`:243`), `Semantics.Initial.Presentation.pullCube` (`:249`), `Semantics.Initial.Presentation.substTerm` (`:256`), `Semantics.Initial.Presentation.substCube` (`:261`), `Semantics.Initial.Presentation.pullTermEq` (`:268`), `Semantics.Initial.Presentation.pullCubeEq` (`:275`), and `Semantics.Initial.Presentation.boundary` (`:284`) prove the conditional semantic soundness/stability interfaces. They assume a strong `Presentation` plus the evaluation/laws/comparison hypotheses; they do not construct a concrete model.
- **Product comparison.** `Semantics.Initial.ProductComparison.shapeAppAt` (`Semantics/ProductComparison.lean:70`) proves the stated shape-application comparison under the explicit product-comparison structure.
- **Initial soundness example.** `Semantics.Examples.Initial.allRules` (`Semantics/Examples/CoreSoundness.lean:266`) and `Semantics.Examples.Initial.guardedComparison` (`:270`) prove a specific example using terminal ordinary fibers and the horizontal interval at degree `(0,0)`. It is not a Reedy or full concrete model (`Semantics/Examples/CoreSoundness.lean:7-12`).
- **Shape-context pullbacks.** `Semantics.ShapeContexts.tope_pullback` (`Semantics/ShapeContexts.lean:475`), `Semantics.ShapeContexts.context_pullback` (`:481`), and `Semantics.ShapeRealization.valid_context_base` (`:513`) prove the stated pullback/realization compatibility results.
- **Frontend soundness.** `RzkSource.parse_sound` (`RzkSource.lean:21`), `RzkSource.lex_sound` (`RzkSource/Lexer.lean:124`), `RzkSource.checkFile_sound` (`RzkSource/Correspondence.lean:307`), `RzkSource.Checked.sound` (`RzkSource/Check.lean:160`), and `RzkSource.C1.process_sound` (`RzkSource/C1.lean:281`) prove bounded frontend/correspondence interfaces, not general elaboration or semantic completeness.

## ASSUMED / conditional structures

These are explicit hypotheses or model structures, not hidden `sorry` proofs:

| Hypothesis/structure | Location | What is assumed |
|---|---|---|
| `Semantics.Initial.Operations.Laws` | `Semantics/ValueAlgebra.lean:63-105` | Value-algebra closure, extensionality, computation, shape, restriction, and glue laws. |
| `Semantics.Initial.Evaluation` | `Semantics/ValueAlgebra.lean:111-168` | Partial interpretation/evaluation data and its satisfaction interface. |
| `Semantics.Initial.ProductComparison` | `Semantics/ProductComparison.lean:23-39` | Product reconstruction/extensionality and cube comparison equations. The file explicitly says these do not say anything about identity types or propositional function extensionality (`:7-11`). |
| `Semantics.Initial.Presentation` | `Semantics/CoreSoundness.lean:119-146` | A strong presentation/realization with the equations required by the soundness induction; see `Semantics/Initial.md:74-86`. |
| `RzkCore.MixedInterval.Model` | `RzkCore/LatticeInterval.lean:95-119` | A bounded distributive lattice with a directed total sublattice; soundness is relative to this class, not a construction of every such model. |
| `RzkCore.ExternalAssumption` | `RzkCore/Declarations.lean:61-77` | Named `sectionParameter` and `postulate` assumptions. `FullVerify.project` takes their derivability as an external premise (`RzkCore/FullVerify.lean:324-343`); `closed_sound` uses an empty allowed-assumption list (`:352-354`). |

The semantic `#print axioms` check reported Lean’s standard `propext`, `Classical.choice`, and `Quot.sound`; it did not report a custom repository `sorry` or axiom dependency for the inspected declarations.

## INTENDED / open and major gaps

- **No global consistency, subject-reduction, normalization, or full-language completeness theorem was found.** Local results such as `Derivable.no_univ_self`, `MixedInterval.Square.no_cover`, and `TopeTests.endpointContradiction_entails` are not global consistency proofs. `Derivable` is an inductive judgment relation, not by itself a proved reduction semantics.
- **General normalization, conversion completeness, and canonicity are explicitly open.** `RzkCore/C1/Conversion.lean:14-18` lists termination of general normalization, completeness of conversion, and canonicity of scoped normal forms as separate obligations. The C1 replay also has no proof search, normalization, or parser (`RzkCore/C1/Verify.lean:48`).
- **The lattice checker has no general completeness claim.** `tests/lattice/README.md:19-29` says so explicitly; naturality, tininess, and modal axioms remain open at `:40-47`.
- **Concrete model and full-language obligations remain.** `Semantics/Initial.md:177-191` lists concrete-model, universe-closure, stability, full-language, and proof-transfer obligations, and says no Reedy instance is claimed there. `README.md:1567-1571` leaves general elaboration and concrete model interpretation open; `README.md:1581-1587` says the raw bisimplicial data still need a concrete interpretation with the required laws and describes the stronger full-language roadmap.
- **The raw bisimplicial development is a skeleton.** `Semantics/Bisimplicial.lean:32-68` defines raw data, not a completed semantic model with all required laws.

## Bridge: source present, not verified here

`Bridge/RzkBridge` contains 1,682 lexical theorem-like declarations and `Bridge/tests` contains 854, but the separate package was not built in this audit. Its external `lean-formalizations` revision is `db44b88b44d9e2020a6b55a57e3ff26b874a93ab`, with Mathlib revision `56a005855ea17e0b0958f73ec801ae140b0a1679` through its manifest. Examples visible in source, all **UNVERIFIED** rather than proved by this audit, include:

- `RzkBridge.exists_generatorTransport` — `Bridge/RzkBridge/GeneratorTransport.lean:94`.
- `RzkBridge.SmallReedyDisplay.exists_preliminaryTransport` — `Bridge/RzkBridge/GeneratorTransport.lean:102`.
- `RzkBridge.DecodedInterval.section_iff` — `Bridge/RzkBridge/DecodedInterval.lean:91`.
- `RzkBridge.Direct.Derivation.sound` — `Bridge/RzkBridge/DirectSoundness.lean:452`.

## Model/soundness/completeness assessment

The repository contains substantial **conditional** checker-correctness and semantic-soundness developments for bounded fragments. It does not establish global consistency, full-language subject reduction, normalization, or completeness. The initial soundness example is limited to terminal ordinary fibers and the horizontal interval at degree `(0,0)`; it is not a Reedy or full concrete model. A full semantic result would still need the explicit evaluation/presentation/product-comparison hypotheses to be instantiated by a concrete model, together with the outstanding universe, stability, full-language, and proof-transfer work. Bridge’s downstream proof scripts should not be included in the verified results without building that package and its external dependencies.
