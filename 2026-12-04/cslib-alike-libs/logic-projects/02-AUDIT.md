# Read-only logic audit

No repository files were changed and no Lean build was run. I audited the first-party source trees, including tests and adjacent areas; vendored `.lake` packages, `.git`, and generated outputs were not treated as separate implementations.

**Citation aliases** (all paths are repo-relative):

- `F` = `Foundation/Foundation`
- `P` = `Foundation-pre-855/Foundation`
- `C` = `cslib-frontier/CslibFrontier`
- `L` = `cslib/Cslib`
- `M` = `manyvalued/Manyvalued`
- `U` = `RequestProject` in `lean-melearning-2001.06138-sequent-calculi-for-a-unity-of-logic`
- `W` = `logic-projects` in `notes/2026-12-04/cslib-alike-libs`
- `D` = `logic-projects-docs` in the same notes directory

“No theorem found” below means no declaration was found in the searched first-party Lean trees; it is not a claim of mathematical absence. Such items are marked **UNVERIFIED**.

## T1. Inventory

There are **40 logic ids**, not 47: the 47 `id` occurrences comprise 7 category ids and 40 logic ids (`W/src/lib/data/projects-with-logics-dirs-and-files-info.ts:7-51`). The zoo has **92 edges**: `arith-0`–`arith-33` and `zoo-0`–`zoo-57` (`W/scripts/logic-zoo-builder.ts:1182-1203`).

### T1.1 Existing 40 ids

| Current id → proposed disposition | Kind and language | Repo(s) | Entry declaration(s) | Reuse / coverage |
|---|---|---|---|---|
| `cpc` → keep, split calculi | Classical propositional logic; ND, Hilbert, LK, Tait | CSwL, F, P, L, C, U | `CSwL/CSwL/Logic/PL.lean:53`; `F/Propositional/Entailment/Cl.lean:11`; `L/Logics/Propositional/Defs.lean:43,91-98`; `C/Logics/Propositional/Semantics.lean:47`; `U/Logics/Formulas.lean:40` | Independent reimplementations; CSwL is pedagogical. Tait/Dialectica are additional entries below. |
| `ipc` → keep, separate semantics/calculi | Intuitionistic propositional logic; LJ/ND/Heyting/Kripke | F, P, L, C, U | `F/Propositional/Entailment/Int.lean:64`; `L/Logics/Propositional/Defs.lean:91`; `C/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean:188`; `U/Logics/Calculi.lean:92` | Separate syntaxes; unity’s `IL` is propositional, not first-order IFOL. |
| `mpc` → keep; do not identify with unity `LJm` | Minimal propositional logic | F, P | `F/Propositional/Entailment/Minimal.lean:13`; `P/Propositional/Entailment/Minimal.lean:13` | Snapshot pair. Unity `LJm` additionally lacks right weakening (`U/Semantics/Heyting.lean:92-111`). |
| `prop-proof-complexity` → split per calculus | Propositional refutation/proof systems | C | `C/Logics/Propositional/Resolution.lean:162`; `Frege.lean:101`; `ExtendedFrege.lean:95` | Standalone frontier development; many additional systems below. |
| `qbf` → keep; separate normal-form measure | Quantified Boolean formulas | C | `C/Logics/Propositional/QBF.lean:76` | Standalone; only a CNF embedding was found (`QBF.lean:340-344,420-433`). |
| `boolean-clones` → reclassify | Boolean clones / operation algebras | C | `C/Logics/BooleanClone/Basic.lean:41`; `Post.lean:29` | Not a logic; the full clone lattice is explicitly not asserted (`Post.lean:29`). |
| `polymorphism` → keep, split Boolean special case | CSP polymorphisms over arbitrary domains | C | `C/Logics/Polymorphism.lean:50`; `Polymorphism/BooleanClone.lean:53-73` | Generalizes `BooleanClone`; not a logical strength relation. |
| `cll` → split cslib and unity | Classical linear logic; LLK and phase semantics | L, U | `L/Logics/LinearLogic/CLL/Basic.lean:29,186`; `PhaseSemantics/Basic.lean:69`; `U/Logics/Formulas.lean:144`; `U/Logics/Calculi.lean:235` | Two distinct implementations. No full `CLL`/`LLK` declaration was found in P. |
| `mll` → split by repository | Multiplicative linear logic | L, P | `L/Logics/LinearLogic/CLL/MLL.lean:37,100,177-184`; `P/LinearLogic/MLL/Propositional.lean:14,64` | Cslib has a genuine CLL fragment; P has a separate syntax/calculus. No unity MLL node was found. |
| `mell` → keep only verified P node | Multiplicative-exponential linear logic | P; L has only full CLL syntax | `P/LinearLogic/MELL/Propositional.lean:14,102`; `L/Logics/LinearLogic/CLL/Basic.lean:29` | No dedicated cslib MELL fragment predicate was found; do not count full CLL syntax as a separate MELL implementation. |
| `ill` → split unity calculi/parameters | Intuitionistic linear logic and LLJ | U | `U/Logics/Formulas.lean:79`; `U/Logics/Calculi.lean:131` | Self-contained; `Formulas.lean` imports only Mathlib (`:1-3`). |
| `fol-classical` → keep, split semantics/calculi | Classical first-order logic | CSwL, F, P, C | `CSwL/CSwL/Logic/FOL.lean:45,75,104`; `F/FirstOrder/Syntax/Classical/Formula.lean:28`; `F/FirstOrder/LK/Basic.lean:60`; `C/Logics/FirstOrder/Basic.lean:93-171` | Independent implementations; CSwL is pedagogical. |
| `ifol` → keep, split LJ/Hilbert/Kripke | Intuitionistic first-order logic | F, P | `F/FirstOrder/Syntax/Intuitionistic/Formula.lean:20`; `F/FirstOrder/LJ/Basic.lean:46`; `P/FirstOrder/Intuitionistic/Formula.lean:18`; `P/FirstOrder/Intuitionistic/Deduction.lean:19-58` | P uses a Hilbert-style development rather than the current LJ layout. |
| `fo-lfp-tc` → split each operator | FO with LFP/IFP/PFP/TC/DTC | C | `C/Logics/FirstOrder/Operator/LeastFixedPoint.lean:68-93,129-175`; `InflationaryFixedPoint.lean:78-98`; `PartialFixedPoint.lean:18-33,90,181-188,351-359`; `TransitiveClosure.lean:86`; `DeterministicTransitiveClosure.lean:191-214` | Standalone; the merged id hides different expressive powers. |
| `fo-finite-var` → split FOᵏ and Cᵏ | Finite-variable and counting logics | C | `C/Logics/FirstOrder/FiniteVariable/Basic.lean:97,422,442`; `Counting.lean:171-179` | `FOᵏ → FO` and `FOᵏ → Cᵏ` translations exist; general strict hierarchy is UNVERIFIED. |
| `sol` → split full SO and fragments | Second-order logic, semantics, LK | F, P, C, CSwL (pedagogical) | `F/SecondOrder/Syntax/Formula.lean:16`; `F/SecondOrder/LK/Basic.lean:53`; `F/SecondOrder/Tarski/Basic.lean:24`; `P/SecondOrder/Syntax/Formula.lean:15`; `C/Logics/SecondOrder/Basic.lean:78-96`; `CSwL/CSwL/Logic/SOL.lean:100-137` | CSwL has a pedagogical SOL implementation omitted by the metadata. |
| `hol` → pedagogical node only | Higher-order/simple-type logic | CSwL | `CSwL/CSwL/Logic/HOL.lean:112-151` | Verso documentation/code, not a compiled cross-library HOL bridge. No SOL→HOL theorem was found. |
| `word-mso` → keep; split S1S/FO[<]/star-free | Monadic SO over finite words | C | `C/Logics/SecondOrder/WordMSO/Basic.lean:76,307` | Standalone; related ω-word development is in `BuchiOmega.lean`. |
| `tree-mso` → keep | Monadic SO over finite trees | C | `C/Logics/SecondOrder/TreeMSO/Basic.lean:77,277` | Standalone; no word/tree or SOL bridge found. |
| `s2s` → keep | Monadic SO over infinite binary trees | C | `C/Logics/SecondOrder/S2S.lean:29-31,99,403` | Explicitly distinct from finite `TreeMSO`; no SOL bridge found. |
| `modal` → split Kₘ and cube members | Propositional multimodal/modal logic | F, L, C, alc | `L/Logics/Modal/Basic.lean:42`; `L/Logics/Modal/Unimodal/Cube.lean:28-97`; `F/ProvabilityLogic/Formula.lean:14`; `alc/Alc/Basic.lean:47` | ALC explicitly reuses cslib modal syntax (`alc/Alc/Basic.lean:8-18`). |
| `provability` → split every logic and PL(T,U) | Provability logics and arithmetic interpretations | F | `F/ProvabilityLogic/GL/Basic.lean:17`; `GLAlpha/Basic.lean:20`; `GLBeta/Basic.lean:24`; `GLPlusBoxBot/Basic.lean:26`; `Grz/Basic.lean:16`; `S/Basic.lean:23`; `D/Basic.lean:20`; `A/Basic.lean:27` | One repository, but the merged id hides distinct logics and relative provability logics. |
| `alc` → keep; optionally split TBox/ABox | Description logic ALC | alc | `alc/Alc/Basic.lean:47,50,94,108,126,133` | Reuses cslib multimodal Kₘ via imports (`:8-18`). |
| `hml` → keep; separate LTS semantics | Hennessy–Milner logic | L | `L/Logics/HML/Basic.lean:59,62,68-76` | Action-indexed alias/specialization of cslib modal logic. |
| `btl` → keep; separate tense model | Basic tense logic | L | `L/Logics/BTL/Basic.lean:35,48,64,76-82` | `Proposition` is an alias of multimodal `Modal.Proposition`, not a proved strict extension. |
| `ltl` → keep; split Büchi compilation | Linear temporal logic over ω-traces | C | `C/Logics/Temporal/LTLToBuchiAndSatisfiability.lean:27-38,53,112` | Standalone; domain is `ωSequence`, not finite `List` words. |
| `sea-battle` → reclassify | Battleship grammar/game model, not future contingents | CSwL | `CSwL/CSwL/SeaBattle.lean:13-40,61-81,110,264` | Pedagogical Verso material; remove from the temporal logic zoo. |
| `k3` → split algebra/ND/sequent/matrix | Strong Kleene three-valued logic | L, M, C | `L/Logics/Kleene/Basic.lean:59`; `M/Logics/Kleene/Semantics.lean:55,193-218`; `C/Logics/Paraconsistent/TruthValue.lean:73` | M explicitly imports and copies cslib K3 (`M/Logics/Kleene/Semantics.lean:8-20`). |
| `lp-fde` → split LP/FDE/matrices | Paraconsistent and many-valued matrices | C | `C/Logics/Paraconsistent/InfiniteValued.lean:135`; `TruthValue.lean:25-31,73` | No LP/FDE implementation was found in M; the merged node conflates different designated sets. |
| `hoare-wp` → split Hoare/WP/cost/program WP | Program verification logics | C | `C/DataStructure/StateTransition/Hoare.lean:49-52`; `CostHoare.lean:59-66`; `C/Computability/Program/WP.lean:53-56` | Assertions are arbitrary state/data predicates, not deep FOL/HOL formulas. |
| `bounded-arith-vpv` → split VPV/Sazonov/KPT | Two-sorted and other bounded arithmetic | C only for VPV | `C/Logics/BoundedArithmetic/VPV.lean:80,125,154,500,1266`; `Sazonov.lean:75-89`; `C/Logics/FirstOrder/KPTWitnessing.lean:31-34` | Metadata `present:true` for F/P means arithmetic directories exist, not that VPV exists (`W/src/lib/data/projects-with-logics-dirs-and-files-info.ts:2813-2827,2859-2873`). |
| `real-arithmetic` → split polynomial/ETR/full FO | Real polynomial formulas and solution sets | C | `C/Logics/RealArithmetic/Basic.lean:45,63,74,121-124` | No full FOL translation or Tarski–Seidenberg decidability theorem was found. |
| `ile` → keep | Extended intuitionistic logic / INC | U | `U/Logics/Formulas.lean:152`; `U/Logics/Calculi.lean:334` | Self-contained. |
| `ille` → split ρ and ι | Extended intuitionistic linear logic / ILC | U | `U/Logics/Formulas.lean:99-123`; `U/Logics/Calculi.lean:168` | `ι=false` and `ι=true` have different proved conservativity status. |
| `cll-neg` → keep; do not equate with LLK | Negative classical linear logic / CLC | U | `U/Logics/Formulas.lean:175-193`; `U/Logics/Calculi.lean:382` | Separate calculus; only translations to ILC were found. |
| `arith-r0-q` → split EQ/R₀/R/Q | Weak arithmetic theories | F, P (R only in F) | `F/FirstOrder/Arithmetic/R0/Basic.lean:28`; `R/Basic.lean:31`; `Q/Basic.lean:35`; `F/FirstOrder/Syntax/Classical/Eq.lean:53-62`; `P/FirstOrder/Basic/Eq.lean:52-59`; `P/FirstOrder/Arithmetic/R0/Basic.lean:15-22` | R is the Tarski–Mostowski–Robinson theory; P has R₀ and Q but no exact R declaration. |
| `arith-pa-minus-iopen` → split PA⁻/IOpen | Peano minus and open induction | F, P | `F/FirstOrder/Arithmetic/PeanoMinus/Basic.lean:57`; `Schemata.lean:52`; `P/FirstOrder/Arithmetic/PeanoMinus/Basic.lean:35-55`; `P/FirstOrder/Arithmetic/Schemata.lean:29-31` | Snapshot pair. |
| `arith-isigma0-ea` → split each theory | IΣ₀/IΔ₀/IΣ⁺₀/BΣ₀/BΠ₀/Ω₁/EA | F; P only for a subset | `F/FirstOrder/Arithmetic/Schemata.lean:61,83`; `Schema/DeltaInduction.lean:29`; `Omega1/Basic.lean:18-26`; `EA/Basic.lean:25`; `P/FirstOrder/Arithmetic/Schemata.lean:33-49`; `P/FirstOrder/Arithmetic/Omega1/Basic.lean:14-19` | Exact P names for EA, IΔ, IΣ⁺, BΣ/BΠ are absent; see T2.1. |
| `arith-isigma1-2` → split each theory | IΣ/IΠ/LΣ/LΠ/BΣ/BΠ/IΔ at higher indices | F; P only for IΣ/IΠ | `F/FirstOrder/Arithmetic/Schemata.lean:61,69,83,115,119,147,153`; `Schema/DeltaInduction.lean:29`; `P/FirstOrder/Arithmetic/Schemata.lean:37-51` | P’s generic hierarchy is not proof of equality with current collection/least-number/broad theories. |
| `arith-pa-ta` → split PA/TA and Con/Incon extensions | Peano and true arithmetic | F, P | `F/FirstOrder/Arithmetic/Schemata.lean:99`; `TA/Basic.lean:8`; `P/FirstOrder/Arithmetic/Schemata.lean:53-55`; `P/FirstOrder/Arithmetic/TA/Basic.lean:8-10` | P also has Con/Incon and the extension examples (`P/FirstOrder/Incompleteness/Consistency.lean:61-63`; `Examples.lean:18-33`). |

### T1.2 Distinct systems outside the 40 ids

These are the additional logic-like systems found in the full-tree pass. “New” means no current `LogicFamilyInfo` id covers the system.

| Proposed id | Kind / language | Repo and entry | Reuse / status |
|---|---|---|---|
| `pre855-ll-fo` — **new** | First-order linear logic LL₀/LK¹ and Girard embedding | P | `P/LinearLogic/LL/FirstOrder/Formula.lean:16`; `Calculus.lean:46`; `ClassicalEmbedding.lean:128,359,449-452` | Separate pre-855 development, including `forget` and `Girard`. |
| `pre855-mll-goi` — **new** | Geometry-of-interaction semantics for MLL | P | `P/LinearLogic/MLL/GoI.lean:24,313,346-354` | Separate semantics, not covered by `mll`. |
| `pre855-coherence-space` — **new** | Coherence spaces and stable functions | P | `P/Semantics/CoherenceSpace/Basic.lean:17,97-101`; `StableFunction.lean:25-32` | Denotational semantics not covered by the 40 ids. |
| `pre855-second-order` — **new implementation node** | SO syntax, semantics, and derivation | P | `P/SecondOrder/Syntax/Formula.lean:15`; `Semantics.lean:19,60`; `Derivation.lean:45` | Snapshot counterpart of current SO; no cross-repo import. |
| `foundation-tait` — **new calculus node** | Tait-style classical propositional calculus | F, P | `F/Propositional/Boolean/Tait.lean:64`; `P/Propositional/Tait/Calculus.lean:12` | Covered only indirectly by `cpc`. |
| `foundation-dialectica` — **new semantics node** | Dialectica witnesses/counters | F, P | `F/Propositional/Dialectica/Basic.lean:17-53`; `P/Propositional/Dialectica/Basic.lean:15-51` | Covered only indirectly by `ipc`. |
| `foundation-fol-interpretation` — **new translation framework** | Direct/mutual first-order interpretations | F, P | `F/FirstOrder/LK/Interpretation.lean:15,78,395-465`; `P/FirstOrder/Interpretation.lean:14,386-445` | Relevant to arithmetic and arithmetization edges. |
| `foundation-bst` — **new theory** | Basic set theory | F | `F/FirstOrder/SetTheory/BST/Basic.lean:18-42` | First-order set theory. The comment at `:10` says “minus replacement,” while `:18` says “minus separation”; the declaration at `:19-40` is the authoritative evidence. |
| `foundation-sep-repl` — **new schemata** | Separation and replacement | F | `F/FirstOrder/SetTheory/Schemata.lean:26-43` | Set-theory axiom schemata. |
| `foundation-z-zc` — **new theories** | Zermelo and Zermelo–choice | F | `F/FirstOrder/SetTheory/Z/Basic.lean:26,46` | Set theories. |
| `foundation-zf-zfc` — **new theories** | ZF and ZFC | F | `F/FirstOrder/SetTheory/ZF/Basic.lean:18,45` | Set theories. |
| `pre855-set-theories` — **new snapshot nodes** | Z/ZF/ZC | P | `P/FirstOrder/SetTheory/Basic/Axioms.lean:69,96,144` | Pre-855 set-theory development. |
| `foundation-z2-aca0` — **new theories** | Second-order arithmetic Z₂ and ACA₀ | F | `F/SecondOrder/Arithmetic/Z2.lean:17-20`; `ACA0.lean:17-21` | SO arithmetic, not covered by `sol` as a single merged node. |
| `foundation-zoo-tooling` — **new tool** | Arithmetic/provability zoo generation and reduction | F | `F/Zoo/Basic.lean:23,60,119`; `F/Zoo/Collect.lean:24,101` | Tooling, not another logic. |
| `unity-relevance-r` — **new** | Church’s implicational relevance logic R→ | U | `U/Relevance/Church.lean:33,47,63` | Not covered by `ill` or `mpc`. |
| `unity-relevance-lr` — **new calculus** | LR→ sequent calculus | U | `U/Relevance/Sequent.lean:43-53` | Sequent counterpart of R→. |
| `unity-sugihara` — **new semantics/countermodel** | Three-element Sugihara matrix and weakening failure | U | `U/Relevance/Sugihara.lean:33,43,49,72,88,96-102` | Semantics for relevance logic. |
| `unity-relevance-embeddings` — **new translations** | LR→ into LJ and LK | U | `U/Relevance/Embeddings.lean:30,35,64,85` | Explicit relevance-to-intuitionistic/classical embeddings. |
| `unity-boolean-semantics` — **new semantics** | Boolean-algebra model of CL | U | `U/Semantics/Boolean.lean:34,44,67,366` | Denotational semantics. |
| `unity-girard-quantale` — **new semantics** | Girard quantales | U | `U/Semantics/GirardQuantale.lean:45,93,153` | Linear-logic algebraic semantics. |
| `unity-star-autonomous` — **new semantics** | *-autonomous categories | U | `U/Semantics/StarAutonomous.lean:49,58,251` | Categorical linear-logic semantics. |
| `unity-bicartesian-closed` — **new semantics** | Bicartesian closed categories | U | `U/Semantics/BicartesianClosed.lean:177,216` | Intuitionistic categorical semantics. |
| `unity-okada` — **new semantics** | Okada closed-set algebras | U | `U/Semantics/Okada.lean:25,36,54` | Used in conservativity/cut-elimination arguments. |
| `unity-thin-polycategory` — **new framework** | Thin polycategories and coloured operads | U | `U/Semantics/Polycategory.lean:31-102` | Underlying categorical framework. |
| `cslib-ccs` — **new process calculus** | CCS and labelled transition semantics | L | `L/Languages/CCS/Basic.lean:44`; `Semantics.lean:36` | Not covered by HML/BTL ids. |
| `cslib-ski` — **new calculus** | SKI combinatory logic | L | `L/Languages/CombinatoryLogic/Defs.lean:44`; `Basic.lean:78` | Programming/language calculus. |
| `cslib-stateful-processes` — **new process model** | Stateful processes and LTS | L | `L/Languages/StatefulProcesses/Basic.lean:61,72,175` | Adjacent process semantics. |
| `cslib-choreography` — **new process model** | Choreography | L | `L/Languages/Mech/Choreography/Basic.lean:54,63` | Adjacent process semantics. |
| `cslib-lambda-calculi` — **new calculi** | Untyped lambda, STLC, Fsub | L | `L/Languages/LambdaCalculus/LocallyNameless/Untyped/Basic.lean:35`; `Stlc/Basic.lean:39,51`; `Fsub/Basic.lean:33,49` | Type/rewriting calculi outside the 40 ids. |
| `cslib-inference-framework` — **new framework** | Generic inference systems, operators, LTS/bisimulation | L | `L/Foundations/Logic/InferenceSystem/Defs.lean:31`; `Foundations/Logic/Operators.lean:27,192`; `Foundations/Semantics/LTS/Basic.lean:64`; `Bisimulation.lean:95` | Shared framework, not a separate named logic. |
| `cslib-relation-algebra` — **new algebraic framework** | Relation algebra and residuals | L | `L/Order/Residual.lean:60`; `RelationAlgebra/Basic.lean:38`; `Relation/Defs.lean:33` | Relevant to modal/relational semantics. |
| `frontier-sazonov` — **new theory** | Sazonov universal theory of finite words | C | `C/Logics/BoundedArithmetic/Sazonov.lean:75-89` | Distinct from VPV. |
| `frontier-kpt-conditional-arithmetic` — **new fragment** | KPT witnessing and finite conditional arithmetic | C | `C/Logics/FirstOrder/KPTWitnessing.lean:31-34` | Explicitly **not** Cook PV or KPT PV₁. |
| `frontier-line-proof` — **new proof framework** | Generic line proofs | C | `C/Logics/Propositional/LineProof.lean:70-93` | Underlies several proof systems. |
| `frontier-parity-system` — **new calculus** | Parity equations/derivations | C | `C/Logics/Propositional/ParitySystem.lean:62-86` | Additional proof system. |
| `frontier-linear-equational` — **new calculus** | Linear equational calculus | C | `C/Logics/Propositional/LinearEquationalCalculus.lean:59-159` | Additional proof system. |
| `frontier-sigma-three` — **new normal-form measure** | Σ₃/Π₃ CNF/DNF normal forms | C | `C/Logics/Propositional/SigmaThree.lean:68-126` | Not the QBF logic itself. |
| `frontier-stabbing-planes` — **new calculus** | Stabbing planes | C | `C/Logics/Propositional/StabbingPlanes.lean:110-170` | Additional proof system. |
| `frontier-pts` — **new type theory** | Pure type systems and lambda cube | C | `C/Languages/LambdaCalculus/PureTypeSystem/Syntax.lean:37`; `Typing.lean:64`; `LambdaCube.lean:53` | Outside the 40 ids. |
| `frontier-stlc-curry-howard` — **new calculus/semantics** | STLC Curry–Howard development | C | `C/Languages/LambdaCalculus/LocallyNameless/Stlc/CurryHoward.lean:45` | Adjacent type theory. |
| `frontier-untyped-normalization` — **new calculus** | Untyped lambda normalization | C | `C/Languages/LambdaCalculus/LocallyNameless/Untyped/Normalization.lean:42` | Adjacent rewriting system. |
| `frontier-combinatory-pca` — **new semantics** | Partial combinatory algebras and Kleene first models | C | `C/Languages/CombinatoryLogic/PartialCombinatoryAlgebra.lean:100`; `KleeneFirstModel.lean:112` | Denotational computability semantics. |
| `frontier-imp` — **new language semantics** | IMP syntax, semantics, compiler | C | `C/Languages/Imp/Syntax.lean:43,79`; `Semantics.lean:245`; `Compiler.lean:80` | Imperative-language semantics. |
| `frontier-sql` — **new query language/semantics** | SQL expressions, queries, equivalence | C | `C/Languages/SQL/Expr.lean:69`; `Query.lean:282`; `QueryEquiv.lean:73` | SQL has three-valued/Kleene connections but is a separate formal system. |
| `frontier-probabilistic-oracle` — **new computation model** | Typed oracle computations and semantics | C | `C/Languages/Probabilistic/OracleComp.lean:77`; `Languages/Probabilistic/Semantics.lean:295` | Adjacent semantic model. |
| `frontier-digital-electrical` — **new device semantics** | Digital/electrical netlists and device models | C | `C/Languages/Digital/Netlist.lean:125`; `DualRail.lean:246`; `C/Languages/Electrical/DeviceModels.lean:112` | Electrical details are **UNVERIFIED** beyond the entry points. |
| `frontier-rewriting-model-theory` — **new frameworks** | Term rewriting, LTS, model theory, Stone duality | C | `C/Foundations/TermRewriting/CriticalPair.lean:77`; `TermGraph.lean:65`; `Foundations/Semantics/LTS/PartialStep.lean:1`; `Foundations/ModelTheory/Basic.lean:1`; `Foundations/Logic/StoneDualityUltrafiltersLosAndCompactness.lean:564` | Adjacent formal frameworks. |
| `cswl-sol-pedagogical` — **new pedagogical node** | Second-order logic syntax/evaluation | CSwL | `CSwL/CSwL/Logic/SOL.lean:100-137,276-313,394-421` | Verso documentation, not a compiled cross-library bridge. |
| `cswl-tol-documentation` — **documentation only** | Third-order logic discussion | CSwL | `CSwL/CSwL/Logic/TOL.md:1,43-57` | Markdown/Verso material; no compiled TOL system was verified. |
| `cswl-natural-language-composition` — **new semantics** | Natural-language composition and generalized quantifiers | CSwL | `CSwL/CSwL/Composition/Interpretation.lean:51-74,116-146`; `Quantification.lean:102-108,179-194` | Pedagogical semantics, not a logic-family implementation. |
| `manyvalued-k3-calculi` — split `k3` | Signed formulas, ND, sequent calculus, completeness | M | `M/Logics/Kleene/SignedFormula.lean:74-88`; `NaturalDeduction/Basic.lean:93`; `SequentCalculus/Basic.lean:86-94`; `SequentCalculus/Completeness.lean:131,234-269` | M reuses cslib K3 and the cslib inference framework. |

General computability, cryptography, game, and algorithm modules were also scanned; they are support formalizations rather than additional named logic families. Their presence should not be used to infer extra `LogicFamilyInfo` ids without a specific logical declaration.

## T2. Verification of the suspected errors

### T2.1 Arithmetic theories in pre-855

Yes/no by exact declaration name:

| Theory in `arithmetic.json` | Exists in Foundation-pre-855? | Evidence |
|---|---|---|
| EQ ℒₒᵣ | **Yes** | `P/FirstOrder/Basic/Eq.lean:52-59` |
| R₀ | **Yes** | `P/FirstOrder/Arithmetic/R0/Basic.lean:15-22` |
| R | **No exact `R` declaration found** | R₀ is present at the same path; current R is `F/FirstOrder/Arithmetic/R/Basic.lean:27-33` |
| Q / Robinson Q | **Yes** | `P/FirstOrder/Arithmetic/Q/Basic.lean:15-26` |
| PA⁻ | **Yes** | `P/FirstOrder/Arithmetic/PeanoMinus/Basic.lean:35-55` |
| IOpen | **Yes** | `P/FirstOrder/Arithmetic/Schemata.lean:29-31` |
| IΣₙ / IΠₙ | **Yes** | `P/FirstOrder/Arithmetic/Schemata.lean:37-51` |
| PA | **Yes, as `Peano`** | `P/FirstOrder/Arithmetic/Schemata.lean:53-55` |
| TA | **Yes** | `P/FirstOrder/Arithmetic/TA/Basic.lean:8-10` |
| Ω₁ | **Yes** | `P/FirstOrder/Arithmetic/Omega1/Basic.lean:14-22` |
| BΣₙ / BΠₙ | **No exact `BSigma`/`BPi` declarations found** | Current declarations are `F/FirstOrder/Arithmetic/Schemata.lean:147,153` |
| LΣₙ / LΠₙ | **No exact `LSigma`/`LPi` declarations found** | Current declarations are `F/FirstOrder/Arithmetic/Schemata.lean:115,119` |
| IΣ⁺ₙ | **No exact `IBroadSigma` declaration found** | Current declaration is `F/FirstOrder/Arithmetic/Schemata.lean:83` |
| IΔₙ | **No exact `IDelta` declaration found** | Current declaration is `F/FirstOrder/Arithmetic/Schema/DeltaInduction.lean:29` |
| EA | **No exact `EA`/`ElementaryArithmetic` declaration found** | Current declaration is `F/FirstOrder/Arithmetic/EA/Basic.lean:25` |

P does have generic `InductionOnHierarchy` (`P/FirstOrder/Arithmetic/Schemata.lean:33-49`), but identifying it with the current collection, least-number, or broad-hierarchy theories is **UNVERIFIED**. P also has Con/Incon and all the Con/Incon extension examples in `arithmetic.json` (`P/FirstOrder/Incompleteness/Consistency.lean:61-63`; `Examples.lean:18-33`). No Conω/Rfn/local-reflection counterpart was found.

### T2.2 R₀, R, essential undecidability, and G1

- **R₀ is essentially undecidable in current Foundation: yes.** The instance is `F/FirstOrder/Arithmetic/R0/Undecidability.lean:64-65`; the general consistent-extension theorem is `:25-26`, and `undecidable` itself is `:72`.
- **G1 is conditional, not an unconditional R₀ instance.** `incomplete` requires `[T.Δ₁] [𝗥₀ ⪯ T] [T.SoundOnHierarchy 𝚺 1]` (`F/FirstOrder/Incompleteness/First.lean:18-20`). No direct R₀ instance of those two additional typeclasses was found, so an R₀-specific G1 application is **UNVERIFIED** from the source alone.
- **R is the Tarski–Mostowski–Robinson theory: yes.** Its header says so at `F/FirstOrder/Arithmetic/R/Basic.lean:6-10`, with the declaration at `:27-33`. R₀ is Cobham’s weaker theory; `R₀ ⪱ R` is proved at `R/Basic.lean:117-119`, and `R ⪱ Q` at `:111-113`.

### T2.3 VPV

- **VPV does not exist in Foundation or Foundation-pre-855.** No `VPV` declaration was found there. The metadata’s `present:true` flags at `W/src/lib/data/projects-with-logics-dirs-and-files-info.ts:2813-2827,2859-2873` refer to arithmetic directories, not VPV implementations.
- The actual frontier system is **Cook–Nguyen’s two-sorted universal bounded arithmetic VPV for polynomial-time reasoning**: `C/Logics/BoundedArithmetic/VPV.lean:15-39`, with `VPVModel` at `:500` and the standard model at `:1266`.
- **No formal relation to PV/S¹₂ or to IΣ₀+Ω₁ was found.** The KPT file explicitly says its finite conditional-arithmetic fragment is not Cook’s PV or KPT’s PV₁ (`C/Logics/FirstOrder/KPTWitnessing.lean:31-34`). Thus zoo edge `zoo-49` is unsupported, and `zoo-50` is wrong-kind.

### T2.4 Unity conservativity and translations

| Declaration | Exact statement / result |
|---|---|
| `ILL.ILCConservative ι` | For all multisets Δ and optional C, `LLJ Δ C ↔ ILC ι (Δ.map embed) (optMs (C.map embed))`, plus the requirement that any ILC proof with embedded multisets Δ,Γ has `Γ.card ≤ 1` (`U/Logics/Diagram.lean:91-94`). The forward direction is proved; the converse relies on cut elimination and is not proved in this file. `ilcConservative_false` proves the `ι=false` case (`U/Logics/ILLConservative.lean:641-643`). |
| `IL.INCConservative` | The analogous statement for full LJ and INC (`U/Logics/Diagram.lean:107-110`). It is **false**: `not_INCConservative` gives the EFQ counterexample (`:289-294`). |
| `IL.INCConservativeMin` | The analogous statement with `LJm`, minimal logic without right weakening (`U/Logics/Diagram.lean:118-121`). It is proved by `incConservativeMin` (`U/Logics/INCConservative.lean:464-467`). |
| `ILe.UnlinConservative ι` | `INC Δ Γ ↔ Unlinearisation bang (ILC ι) (Δ.map T) (Γ.map T)` for all multisets Δ,Γ (`U/Logics/Diagram.lean:265-267`). `not_unlinConservative_false` disproves the `ι=false` case when `x ≠ y` (`U/Logics/ILLConservative.lean:867-871`); the `ι=true` case remains unproved here. |

Translations (`U/Logics/Translations.lean`):

| Declaration | From → to and behavior |
|---|---|
| `ILL.embed` | `ILL.Formula → ILLe.Formula`; preserves variables, top, tensor, with, plus, bang and maps `limp` to `ILLe.limp` (`:50-57`). |
| `IL.embed` | `IL.Formula → ILe.Formula`; preserves variables, top, ff, with, disj, imp (`:61-67`). This is an embedding into the extended language, not Girard’s exponential translation. |
| `ILe.T` | `ILe.Formula → ILLe.Formula`; unlinearisation, with `ff ↦ !⊥`, disjunction/implication using `!` (`:75-82`). |
| `CL.Tbang` | `CL.Formula → CLLneg.Formula`; unlinearisation into CLL⁻ (`:88-94`). |
| `IL.girard` | `IL.Formula → Option (ILL.Formula)`; partial Girard translation, undefined exactly on formulas containing `ff` (`:99-105`). |
| `IL.girardE` | Total `IL.Formula → ILLe.Formula`; `ff ↦ 0` (`:111-117`). |
| `IL.girardS` | `Option (IL.Formula) → ILLe.Formula`; empty succedent maps to `0` (`:121`). |
| `CLLneg.T` | `CLLneg.Formula → ILLe.Formula`; classicalisation into ILC (`:129-136`). |
| `CL.Twn` | `CL.Formula → ILe.Formula`; classicalisation into INC (`:142-148`). |
| `CL.Tbangwn` | `CL → ILLe`, defined as `ILe.T ∘ CL.Twn` (`:154`). |
| `CL.Twnbang` | `CL → ILLe`, defined as `CLLneg.T ∘ CL.Tbang` (`:158`). |
| `CL.Tbangwn_eq_Twnbang` | Proves the two composite routes equal (`:165`). |

**LJm exists:** `U/Semantics/Heyting.lean:92-111`. Full LJ is `U/Logics/Calculi.lean:92`.

### T2.5 CLC versus LLK

**CLC is a separate calculus, not a formally established fragment of LLK.** LLK is declared at `U/Logics/Calculi.lean:235`, while CLC is a separate inductive at `:382` with multiset-left/finset-right sequents and its own weakening rules. The only relevant bridge found is `CLLneg.T : CLLneg.Formula → ILLe.Formula` (`U/Logics/Translations.lean:129-136`) and the sequent soundness theorem `CLC.toILC` (`U/Logics/SoundCLCILC.lean:31-32`). No CLC-fragment-of-LLK theorem was found.

### T2.6 Units

| System | Constructors present |
|---|---|
| ILL | Only `top`; no `bot`, `one`, or `zero` (`U/Logics/Formulas.lean:79-93`). |
| ILLᵉ | All four: `top`, `bot`, `one`, `zero` (`:99-123`). |
| CLL | `CLL.Formula` is an alias of `ILLe.Formula`, hence all four (`:127-147`). |
| CLL⁻ | `tt` and `bot`, not `top`/`one`/`zero` (`:175-193`). |

LLK has unit rules `oneR`, `zeroL`, `topL`, `topR`, `botL`, and `botR` (`U/Logics/Calculi.lean:267-277`). Note that the source’s naming convention calls `⊤` the tensor unit and `1` the with-unit (`U/Logics/Formulas.lean:76-78,101-113`).

### T2.7 Provability-logics claims

The JSON has 14 entries. Every claimed relation is accounted for below.

| Claim | Verdict and Lean evidence |
|---|---|
| `PL(PA) ≊ GL` | **Correct** — `F/ProvabilityLogic/Example.lean:28-29`. |
| `GL ⪱ GL+□⊥ 1` | **Correct strict inclusion** — `Example.lean:31-32`; general theorem `GLPlusBoxBot/Basic.lean:54-58`. |
| `PL(PA ∪ Incon PA) ≊ GL+□⊥ 1` | **Correct** — `Example.lean:34-37`. |
| `PL(PA, PA ∪ Incon PA) ≊ GL+□⊥ 1` | **Correct** — `Example.lean:39-41`. |
| `GL ⪱ GLα {0}` | **Correct strict inclusion** — `Example.lean:43-49`. |
| `GLα {0} ⪱ A` | **Correct strict inclusion** — `Example.lean:51-54`. |
| `PL(IΣ₁, IΣ₁ ∪ Conω IΣ₁) ≊ A` | **Correct** — `Example.lean:62-63`. |
| `PL(IΣ₁, IΣ₁ ∪ RfnΣ₁ IΣ₁) ≊ D` | **Correct** — `Example.lean:68-70`. |
| `PL(PA, PA ∪ Con PA) ≊ GLα {0}` | **Correct** — `Example.lean:56-57`. |
| `PL(PA, PA ∪ Conω PA) ≊ A` | **Correct** — `Example.lean:65-66`. |
| `PL(PA, PA ∪ RfnΣ₁ PA) ≊ D` | **Correct** — `Example.lean:77-79`; the general `NeZero n` version is `:72-75`. |
| `PL(PA, TA) ≊ S` | **Correct** — `Example.lean:59-60`. |
| `A ⪯ D` | **Correct non-strict inclusion** — `F/ProvabilityLogic/A/Basic.lean:107-108`. |
| `A ⪱ D` | **Only conditional** — requires `[Inhabited α]` (`A/Basic.lean:131-132`). The zoo’s unconditional `ssub` is therefore too strong. |
| `D ⪯ S` | **Correct non-strict inclusion** — `F/ProvabilityLogic/D/Basic.lean:38-40`. |
| `D ⪱ S` | **Only conditional** — requires `[Inhabited α]` (`D/Basic.lean:70-73`). |

There are **no GLβ or Grz inclusion/strictness claims in `provability_logic.json`**. GLβ is defined at `F/ProvabilityLogic/GLBeta/Basic.lean:21-27`; the trace file proves `GLα X ⪯ GLβ X` for cofinite X (`Trace.lean:214-215`) and an intersection identity (`:217`), but no direct GL–GLβ strictness theorem was found. Grz is defined at `Grz/Basic.lean:16-31`; its relevant results are box-dot translation equivalences with GL and S (`Grz/Boxdot.lean:66-83`; `S/Boxdot.lean:19-22`), not zoo inclusion edges.

### T2.8 Frontier fixed-point and second-order logics

| System | Existence and entry | Relations actually proved |
|---|---|---|
| FO(LFP) | `C/Logics/FirstOrder/Operator/LeastFixedPoint.lean:68-93,129-175` | Immerman–Vardi `FO(LFP)=P` on ordered structures: `C/Computability/Complexity/ImmermanVardi.lean:58-90`. |
| FO(IFP) | `InflationaryFixedPoint.lean:78-98` | `toLFP` and finite-structure Gurevich–Shelah equivalence at `:1283-1323`. |
| FO(PFP) | `PartialFixedPoint.lean:18-33,90,181-188,351-359` | Ordered `FO(PFP)=PSPACE`: `C/Computability/Complexity/AbiteboulVianu/Ordered.lean:746-781`. |
| FO(TC) | `TransitiveClosure.lean:86` | Strictly more expressive than FO on finite graphs: `TransitiveClosure/Expressiveness.lean:64-92`; ordered `FO(TC)=NL`: `Computability/Complexity/Classes/LogSpace/FirstOrder/TransitiveClosure.lean:478-501` and `.../Converse.lean:244-270`. |
| FO(DTC) | `DeterministicTransitiveClosure.lean:191-214` | `toTC`/`realize_toTC` at `:201-214`; ordered `FO(DTC)=L`: `Computability/Complexity/Classes/LogSpace/FirstOrder/DeterministicTransitiveClosure.lean:92` and `.../Converse.lean:84-97`. |
| SO(TC) | `C/Logics/SecondOrder/Basic.lean:78-96,163-172` | ESO→SO at `:183-190`; this is not a direct FO(LFP/TC)→SOL bridge. |
| ESO | `C/Logics/SecondOrder/Existential.lean:124-152` | ESO→SO at `SecondOrder/Basic.lean:183-190`; Fagin ESO/NP at `Computability/Complexity/Fagin/Ordered.lean:55-110` and `Fagin/Converse.lean:170-190`. |
| “Horn-SO” | Actual namespace is `ESO.Horn`: `SecondOrder/Horn.lean:131-146` | Horn→ESO at `Horn.lean:307`; polynomial-time upper bound at `SecondOrder/Horn/PolyTime.lean:57`. No separate full Horn-SO system was found. |
| “Krom-SO” | Actual namespace is `ESO.Krom`: `SecondOrder/Krom.lean:126-141` | Krom→ESO at `Krom.lean:210`; Krom→FO(TC) at `Krom/TransitiveClosure.lean:333-336`; ordered equivalences at `Computability/Complexity/GradelKrom.lean:141-151`. |
| SO-LFP | `SecondOrder/LeastFixedPoint.lean:139-177,270-301` | SO→SO(LFP) at `:298-301`. |
| Σ¹ₖ | `SecondOrder/Alternation.lean:83-120,136-145` | Stockmeyer Σ¹ₖ/PH relations at `Computability/Complexity/Stockmeyer.lean:1707-1917`. |
| S1S | `WordMSO/BuchiOmega.lean:396-520` | S1S→ω-regular at `:784-794`; ω-regular→S1S at `:880-887`; decidability at `:2079-2086`. |
| FO[<] | `WordMSO/FirstOrder.lean:66-107,209-241` | This is FO over finite `List` words, not ω-words. |
| Star-free | `WordMSO/StarFree.lean:17-58,265-272` | McNaughton–Papert `FODefinable ↔ IsStarFree` at `WordMSO/McNaughtonPapert.lean:254-262`. |

## T3. Edge audit

### Direction convention

For arithmetic JSON, `from` is the **weaker** theory and `to` the stronger one (`Foundation/Zoo/template.typ:22-23`); the builder preserves that order (`W/scripts/logic-zoo-builder.ts:1182-1203`). The inspector instead classifies `from` as “stronger” (`W/src/lib/components/LogicZooGraph.svelte:155-158`), so its displayed strength direction is reversed.

`arithmetic.json` has 35 raw entries; the PeanoMinus conjunction entry is omitted, leaving 34 `arith-*` edges (`W/scripts/logic-zoo-builder.ts:15-17,1136-1139`).

### T3.1 All 34 arithmetic edges

| Edge | Stored relation (weaker → stronger unless `eq`) | Verdict | Lean evidence |
|---|---|---|---|
| `arith-0` | BΣ₀ ≊ BΣ₁ | correct | `F/FirstOrder/Arithmetic/Examples.lean:24-26` |
| `arith-1` | BΣ₂ ≊ BΠ₁ | correct | `Examples.lean:30` |
| `arith-2` | BΣ₂ ⪯ IΣ₂ | correct | `Examples.lean:22` |
| `arith-3` | BΣ₁ ≊ BΠ₀ | correct | `Examples.lean:28` |
| `arith-4` | BΣ₁ ⪯ IΣ₁ | correct | `Examples.lean:20` |
| `arith-5` | EA ⪯ IΣ₁ | correct | `F/FirstOrder/Arithmetic/EA/Basic.lean:74` |
| `arith-6` | EQ ℒₒᵣ ⪯ R₀ | correct | `F/FirstOrder/Arithmetic/R0/Basic.lean:34` |
| `arith-7` | IOpen ⪯ IΣ₀ | correct | `F/FirstOrder/Arithmetic/Schemata.lean:749` |
| `arith-8` | IΔ₂ ⪯ BΣ₂ | correct | `F/FirstOrder/Arithmetic/Examples.lean:58` |
| `arith-9` | IΔ₀ ≊ IΣ₀ | correct | `F/FirstOrder/Arithmetic/Schema/DeltaInduction.lean:104` |
| `arith-10` | IΔ₁ ⪯ BΣ₁ | correct | `F/FirstOrder/Arithmetic/Examples.lean:56` |
| `arith-11` | IΣ₂ ≊ IΠ₂ | correct | `Examples.lean:38` |
| `arith-12` | IΣ₂ ⪯ PA | correct | `Examples.lean:60` |
| `arith-13` | IΣ₀ ⪯ IΔ₁ | correct | `Examples.lean:52` |
| `arith-14` | IΣ₀ ≊ IΣ⁺₀ | correct | `Examples.lean:32` |
| `arith-15` | IΣ₀ ⪯ IΣ₀+Ω₁ | correct | `F/FirstOrder/Arithmetic/Omega1/Basic.lean:153` |
| `arith-16` | IΣ₀+Ω₁ ⪯ EA | correct | `F/FirstOrder/Arithmetic/EA/Basic.lean:71` |
| `arith-17` | IΣ₁ ⪯ IΔ₂ | correct | `F/FirstOrder/Arithmetic/Examples.lean:54` |
| `arith-18` | IΣ₁ ≊ IΠ₁ | correct | `Examples.lean:34` |
| `arith-19` | IΣ₁ ≊ IΣ⁺₁ | correct | `Examples.lean:36` |
| `arith-20` | IΣ₁ ⪱ IΣ₁+Con(IΣ₁) | correct | `F/FirstOrder/Incompleteness/Examples.lean:15`; generic strictness `Second.lean:35-38` |
| `arith-21` | IΣ₁ ⪱ IΣ₁+Incon(IΣ₁) | correct | `Incompleteness/Examples.lean:19`; generic strictness `Second.lean:40-43` |
| `arith-22` | IΣ₁+Con(IΣ₁) ⪱ TA | correct | `Incompleteness/Examples.lean:17` |
| `arith-23` | LΠ₁ ≊ IΣ₁ | correct | `F/FirstOrder/Arithmetic/Examples.lean:42` |
| `arith-24` | LΣ₁ ≊ IΣ₁ | correct | `Examples.lean:40` |
| `arith-25` | LΣ₂ ≊ IΣ₂ | correct | `Examples.lean:44` |
| `arith-26` | PA ⪱ PA+Con(PA) | correct | `F/FirstOrder/Incompleteness/Examples.lean:21` |
| `arith-27` | PA ⪱ PA+Incon(PA) | correct | `Incompleteness/Examples.lean:25` |
| `arith-28` | PA+Con(PA) ⪱ PA+Con(PA)+Incon(PA+Con(PA)) | correct | `Incompleteness/Examples.lean:27` |
| `arith-29` | PA+Con(PA) ⪱ TA | correct | `Incompleteness/Examples.lean:23` |
| `arith-30` | PA⁻ ⪯ IOpen | correct | `F/FirstOrder/Arithmetic/Schemata.lean:286` |
| `arith-31` | Q ⪱ PA⁻ | correct | `F/FirstOrder/Arithmetic/PeanoMinus/Basic.lean:576-578` |
| `arith-32` | R ⪱ Q | correct | `F/FirstOrder/Arithmetic/R/Basic.lean:111-113` |
| `arith-33` | R₀ ⪱ R | correct | `R/Basic.lean:117-119` |

### T3.2 All 58 manual edges

“Correct (scoped)” means the Lean theorem exists only for the named unity implementation, not for every repository merged into the endpoint id.

| Edge | Verdict | Evidence and required correction |
|---|---|---|
| `zoo-0` `mpc → ipc` (`ssub`) | **Unsupported strictness** | Only schema inclusion/non-strict `weakerThan_of_le` was found: `F/Propositional/Hilbert/Basic.lean:23-30,89-90`. Use `sub` unless a strictness theorem is added. |
| `zoo-1` `ipc → cpc` (`ssub`) | **Unsupported strictness** | `F/Propositional/Hilbert/Basic.lean:25-30,89-90`; `L/Logics/Propositional/Defs.lean:91-98`. Same correction. |
| `zoo-2` `mpc → ile` (`ssub`, “conservative ext.”) | **Wrong-kind / wrong source system** | The proved statement is LJm→INC conservativity, not full LJ or Foundation MPC: `U/Logics/Diagram.lean:118-121`; `U/Logics/INCConservative.lean:464-467`. Replace with `il-ljm → inc` (`conservative-extension`). |
| `zoo-3` `ill → ille` (`ssub`, “conservative ext.”) | **Wrong-kind** | Formula embedding and one-way soundness exist (`U/Logics/Translations.lean:50-57`; `SoundTop.lean:33`), but conservativity is proved only for `ι=false` (`ILLConservative.lean:641-643`). Use a translation edge, with a separate conditional conservativity edge. |
| `zoo-4` `mll → mell` (`ssub`) | **Unsupported as merged** | Cslib has an MLL fragment of CLL (`L/Logics/LinearLogic/CLL/MLL.lean:35-41,98-104,177-184`), but no dedicated MELL fragment; P has separate MLL/MELL (`P/LinearLogic/MELL/Propositional.lean:14,102`). Split by repository. |
| `zoo-5` `mell → cll` (`ssub`) | **Unsupported as merged** | No dedicated cslib MELL predicate; full CLL syntax is `L/Logics/LinearLogic/CLL/Basic.lean:29`, while P MELL is `P/LinearLogic/MELL/Propositional.lean:14,102`. |
| `zoo-6` `cll-neg → cll` (`ssub`) | **Unsupported / wrong system** | Unity CLC is separate from LLK (`U/Logics/Calculi.lean:235,382`); only `CLLneg.T → ILLe` was found (`Translations.lean:129-136`). Use a translation to `ill-extended`, not a fragment edge to cslib CLL. |
| `zoo-7` `k3 → cpc` (`ssub`) | **Unsupported formally** | K3 has no tautologies (`M/Logics/Kleene/Semantics.lean:205-218`), but no K3-consequence→CPC inclusion theorem was found. Use an explicit matrix-consequence inclusion after adding a bridge. |
| `zoo-8` `lp-fde → cpc` (`ssub`) | **Wrong-kind / merged matrices** | The file distinguishes single-designated and paraconsistent matrices (`C/Logics/Paraconsistent/InfiniteValued.lean:724-750,788-803,816-853`). Split LP/FDE and each matrix before asserting any CPC inclusion. |
| `zoo-9` `boolean-clones → cpc` (`sub`) | **Wrong-kind** | Boolean clones are operation algebras (`C/Logics/BooleanClone/Basic.lean:41`), and the full lattice is not asserted (`Post.lean:29`). Use an algebraic-classification edge, not sublogic. |
| `zoo-10` `boolean-clones → polymorphism` (`ssub`) | **Wrong-kind** | `IsPolymorphism` is general (`C/Logics/Polymorphism.lean:50`); Boolean clones are constructed from it at `Polymorphism/BooleanClone.lean:53-73`. Use general→Boolean specialization. |
| `zoo-11` `prop-proof-complexity → cpc` (`sub`, “proof calculi for”) | **Wrong-kind** | Use per-calculus `proof-calculus-for` edges. Proof-system definitions and EF p-simulation are at `C/Logics/Propositional/ExtendedFrege/CookReckhow.lean:411-474`. |
| `zoo-12` `cpc → qbf` (`ssub`) | **Unsupported as a general inclusion** | QBF is a separate inductive (`C/Logics/Propositional/QBF.lean:76-92`); only CNF embedding/evaluation preservation was found (`:340-344,420-433`). Use a quantifier-free-fragment/`ofCNF` translation. |
| `zoo-13` `ipc → ill` (Girard) | **Correct (scoped)** | Partial ff-free `IL.girard : IL → Option ILL` (`U/Logics/Translations.lean:99-105`); sequent translation `LJ.toLLJ` at `ILLConservative.lean:650-655`. Keep the unity-only, partial-translation qualification. |
| `zoo-14` `ile → ille` (`T!`) | **Correct (scoped)** | `ILe.T` at `U/Logics/Translations.lean:75-82`; sequent soundness `INC.toILC` at `SoundINCILC.lean:31-32`. |
| `zoo-15` `cll-neg → ille` (`T?`) | **Correct (scoped)** | `CLLneg.T` at `U/Logics/Translations.lean:129-136`; `CLC.toILC` at `SoundCLCILC.lean:31-32`. |
| `zoo-16` `cpc → ile` (`T?`) | **Correct (scoped)** | `CL.Twn` at `U/Logics/Translations.lean:142-148`; `LK.toINC` at `SoundLKINC.lean:60-61`. |
| `zoo-17` `cpc → cll-neg` (`T!`) | **Correct (scoped)** | `CL.Tbang` at `U/Logics/Translations.lean:88-94`; `LK.toCLC` at `SoundLKCLC.lean:64-65`. |
| `zoo-18` `ipc → ifol` (`ssub`) | **Unsupported cross-repo inclusion** | Separate IFOL syntax/LJ at `F/FirstOrder/Syntax/Intuitionistic/Formula.lean:20` and `F/FirstOrder/LJ/Basic.lean:46`; no propositional-fragment theorem was found. Use `fragment-of` after adding an embedding. |
| `zoo-19` `cpc → fol-classical` (`ssub`) | **Unsupported cross-repo inclusion** | Classical FOL syntax/LK at `F/FirstOrder/Syntax/Classical/Formula.lean:28` and `F/FirstOrder/LK/Basic.lean:60`; no CPC-fragment theorem found. |
| `zoo-20` `ifol → fol-classical` (`ssub`) | **Unsupported cross-repo inclusion** | Intuitionistic and classical syntax are separate (`F/FirstOrder/Syntax/Intuitionistic/Formula.lean:20`; `Syntax/Classical/Formula.lean:28`). Use `axiomatic-extension` only after a bridge. |
| `zoo-21` `fo-finite-var → fol-classical` (`ssub`) | **Wrong-kind** | `FOᵏ → Mathlib FO` is a semantics-preserving translation (`C/Logics/FiniteVariable/Basic.lean:422,442`); `FOᵏ → Cᵏ` is `Counting.lean:171,179`. Use `fragment-of`/translation; strictness is UNVERIFIED. |
| `zoo-22` `fol-classical → fo-lfp-tc` (`ssub`) | **Wrong-kind for the merged node** | TC strictness is proved (`C/Logics/FirstOrder/Operator/TransitiveClosure/Expressiveness.lean:64-92`); LFP has separate Immerman–Vardi evidence (`Computability/Complexity/ImmermanVardi.lean:58-90`). Split by operator. |
| `zoo-23` `fo-lfp-tc → sol` (`ssub`) | **Unsupported as drawn** | `SecondOrder/Basic.lean:183-190` proves ESO→SO, and `LeastFixedPoint.lean:279-301` proves SO→SO(LFP), not the claimed merged bridge. Add a direct definability translation. |
| `zoo-24` `word-mso → sol` (`ssub`) | **Unsupported** | WordMSO is `C/Logics/SecondOrder/WordMSO/Basic.lean:76`; `Monadic.lean:85-88` concerns monadic ESO, not a full word-MSO→SOL bridge. |
| `zoo-25` `tree-mso → sol` (`ssub`) | **Unsupported** | TreeMSO is `C/Logics/SecondOrder/TreeMSO/Basic.lean:77`; no SOL embedding was found. |
| `zoo-26` `s2s → sol` (`ssub`) | **Unsupported** | S2S is explicitly distinct from finite TreeMSO (`C/Logics/SecondOrder/S2S.lean:29-31,99`); no SOL bridge found. |
| `zoo-27` `word-mso → tree-mso` (words as unary trees) | **UNVERIFIED / unsupported** | Only the separate syntaxes `WordMSO/Basic.lean:76` and `TreeMSO/Basic.lean:77` were found; no unary-chain translation. |
| `zoo-28` `tree-mso → s2s` (finite subtree embedding) | **UNVERIFIED / unsupported** | `TreeMSO/Basic.lean:77`; `S2S.lean:29-31,99`; no finite-subtree translation was found. |
| `zoo-29` `sol → hol` (`ssub`) | **Wrong-kind / unsupported** | CSwL HOL is pedagogical (`CSwL/CSwL/Logic/HOL.lean:112-151`); Foundation SO syntax is `F/SecondOrder/Syntax/Formula.lean:16`. No compiled HOL bridge was found. |
| `zoo-30` `cpc → modal` (`ssub`) | **Unsupported** | Modal syntax is `L/Logics/Modal/Basic.lean:42-52`; no CPC inclusion theorem was found. Use a K-over-CPC axiomatic-extension edge after adding one. |
| `zoo-31` `alc → modal` (`sub`) | **Correct as specialization, wrong strength kind** | ALC is explicitly a notational variant reusing cslib Kₘ (`alc/Alc/Basic.lean:14-18,47-57`). Use `specialization`/translation, not logical strength. |
| `zoo-32` `hml → modal` (`sub`) | **Correct as specialization** | HML is an action-indexed modal alias and has `Model.toModal` (`L/Logics/HML/Basic.lean:59,68-76`). Use `specialization`. |
| `zoo-33` `modal → btl` (`ssub`) | **Wrong direction/semantics** | BTL’s proposition is an alias of multimodal modal proposition (`L/Logics/BTL/Basic.lean:45-48,76-82`). Use BTL→modal specialization, not a strict modal extension. |
| `zoo-34` `modal → fol-classical` (`ssub`, standard translation) | **Unsupported** | Only the CSwL documentation claim was found (`CSwL/CSwL/Logic/Logics-that-are-weaker-than-FOL.md:12-17`); no Lean standard translation was found. |
| `zoo-35` `modal → fo-finite-var` (standard translation to FO²) | **Unsupported** | `FiniteVariable/Basic.lean:422,442` translates FOᵏ to FO, not modal logic to FO²; the modal claim is only `Logics-that-are-weaker-than-FOL.md:12`. |
| `zoo-36` `btl → fol-classical` (`ssub`) | **Unsupported** | BTL is a modal alias (`L/Logics/BTL/Basic.lean:48,82`); no standard-translation theorem was found. |
| `zoo-37` `ltl → word-mso` (`ssub`, Kamp) | **Wrong domain / unsupported** | LTL is over `ωSequence` (`C/Logics/Temporal/LTLToBuchiAndSatisfiability.lean:27-38,53,112`), while WordMSO FO[<] is over finite `List` words (`WordMSO/FirstOrder.lean:17-24,99-107`). Use an ω-word/S1S node instead. |
| `zoo-38` `ltl → fol-classical` (Kamp) | **Unsupported** | Only the documentation claim `Logics-that-are-weaker-than-FOL.md:17` was found; no Kamp translation theorem was found. |
| `zoo-39` `sea-battle → btl` | **Wrong** | `CSwL/CSwL/SeaBattle.lean:13-40,61-81` is the Battleship grammar/game, not future contingents. Remove/reclassify as `battleship-grammar`. |
| `zoo-40` `modal → prov:GL` (`ssub`) | **Wrong target** | GL is K4 plus Löb (`F/ProvabilityLogic/GL/Basic.lean:17`), not an extension of every multimodal Kₘ. Add a K4 node and an axiomatic-extension edge. |
| `zoo-41` `modal → prov:Grz` (`ssub`) | **Wrong target** | Grz is 4+T+Grz (`F/ProvabilityLogic/Grz/Basic.lean:16-31`), not a generic modal extension. Add an S4 node; strictness needs a separate proof. |
| `zoo-42` `GL → GL+□⊥1` (`ssub`) | **Correct** | `F/ProvabilityLogic/Example.lean:31-32`; `GLPlusBoxBot/Basic.lean:54-58`. |
| `zoo-43` `GL → GLα{0}` (`ssub`) | **Correct** | `F/ProvabilityLogic/Example.lean:43-49`. |
| `zoo-44` `GLα{0} → A` (`ssub`) | **Correct** | `F/ProvabilityLogic/Example.lean:51-54`. |
| `zoo-45` `A → D` (`ssub`) | **Unsupported as unconditional strict edge** | Non-strict `A ⪯ D` is `A/Basic.lean:107-108`; strictness requires `[Inhabited α]` at `:131-132`. Use `sub`, or add the hypothesis. |
| `zoo-46` `D → S` (`ssub`) | **Unsupported as unconditional strict edge** | Non-strict `D ⪯ S` is `D/Basic.lean:38-40`; strictness requires `[Inhabited α]` at `:70-73`. |
| `zoo-47` `ipc → prov:Grz` (GMT) | **Wrong target / partially supported** | The formal GMT result is IPC→S4 (`C/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean:3007-3012,3076-3077`). No Grz GMT theorem was found; use `ipc → modal:S4`, with Grz UNVERIFIED. |
| `zoo-48` `fol-classical → arith:EQ` (translation) | **Wrong direction/kind** | EQ is a theory in an arbitrary first-order language (`F/FirstOrder/Syntax/Classical/Eq.lean:53-62`). Use `EQ ℒₒᵣ formulated-in fol-classical`, not FOL→EQ translation. |
| `zoo-49` `VPV → IΣ₀+Ω₁` | **Unsupported** | VPV is two-sorted Cook–Nguyen arithmetic (`C/Logics/BoundedArithmetic/VPV.lean:15-39,500`); no PV/S¹₂ or IΣ₀+Ω₁ bridge was found. |
| `zoo-50` `VPV → sol` (`ssub`) | **Wrong-kind** | VPV is a two-sorted bounded-arithmetic theory (`VPV.lean:15-39,500`), not a proved fragment of SOL. Use a separate theory node and an explicitly justified relation only. |
| `zoo-51` `fol-classical → real-arithmetic` | **Wrong direction / unsupported** | RealArithmetic contains polynomial Boolean formulas and solution sets (`C/Logics/RealArithmetic/Basic.lean:43-80,121-124`), not full FOL ℝ or a proved Tarski–Seidenberg theorem. Split polynomial/ETR/full-FO nodes. |
| `zoo-52` `fol-classical → hoare-wp` | **Wrong-kind** | Hoare assertions are arbitrary `D.State → Prop` (`C/DataStructure/StateTransition/Hoare.lean:49-52`); WP uses `I.Data → ℕ → Prop` (`C/Computability/Program/WP.lean:53-56`). Use `assertion-language`, not FOL translation. |
| `zoo-53` `hol → hoare-wp` | **Wrong-kind / unsupported** | Same arbitrary-predicate assertions; no HOL import/translation was found. CSwL HOL is pedagogical (`CSwL/CSwL/Logic/HOL.lean:12-35`). |
| `zoo-54` `GL → arith:PA` (plain translation) | **Wrong-kind** | The proved relation is `PL(PA) ≊ GL` (`F/ProvabilityLogic/Example.lean:28-29`). Use `provability-logic-of`/arithmetization, not a plain translation edge. |
| `zoo-55` `S → arith:TA` | **Wrong-kind** | The theorem is `PL(PA,TA) ≊ S` (`Example.lean:59-60`), not a direct S→TA translation. |
| `zoo-56` `GLα{0} → PA+Con` | **Wrong-kind** | The theorem is `PL(PA,PA+Con) ≊ GLα{0}` (`Example.lean:56-57`). Use a relative-provability-logic edge. |
| `zoo-57` `GL+□⊥1 → PA+Incon` | **Wrong-kind** | The theorems are `PL(PA∪Incon PA) ≊ GL+□⊥1` and its relative variant (`Example.lean:34-41`). |

### T3.3 Missing or replacement edges

| Proposed edge | Status and evidence |
|---|---|
| `ipc → cpc` as **Glivenko translation** `A ↦ ¬¬A` | Supported by `C/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean:1091-1092,1109-1110,1117-1118`. Use `glivenko-translation`, not a strength edge. |
| `ifol → fol-classical` as **Gödel–Gentzen negative translation** | Supported by `C/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean:1202-1204`; `F/FirstOrder/LJ/GoedelGentzen.lean:209-213`; `P/FirstOrder/NegationTranslation/GoedelGentzen.lean:194-197`. |
| `ipc → modal:S4` as **GMT translation** | Supported by `C/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean:3007-3012,3076-3077`. Add an S4 node; the Grz part remains UNVERIFIED. |
| `fde ⪯ k3` and `fde ⪯ lp` as strict consequence inclusions | **UNVERIFIED formally.** The repo supplies the four-valued lattice and K3/LP matrix specializations (`C/Logics/Paraconsistent/TruthValue.lean:25-31`; `InfiniteValued.lean:724-750`; `M/Logics/Kleene/Semantics.lean:205-218`), but no matrix-consequence inclusion theorem. Prove per matrix before adding. |
| K3/LP/FDE → CPC consequence inclusions | **UNVERIFIED.** Use separate matrix nodes; the current merged `lp-fde` node is not a valid endpoint (`InfiniteValued.lean:724-750,788-853`). |
| Modal-cube inclusions | Partly supported: 15 semantic logics are defined at `L/Logics/Modal/Unimodal/Cube.lean:28-97`; only `k_subset_d/b/four/five` (`:110-120`) and `d_subset_t`/`k_subset_t` (`:123-129`) were found proved. All other cube edges are **UNVERIFIED**. |
| `FOᵏ → FOᵏ⁺¹`, `Cᵏ → Cᵏ⁺¹`, and FOᵏ/Cᵏ hierarchy edges | FOᵏ→FO and FOᵏ→Cᵏ are proved (`C/Logics/FirstOrder/FiniteVariable/Basic.lean:422,442`; `Counting.lean:171-179`). CFI and threshold separations exist (`CFI.lean:101-145`; `CliqueThreshold/ZqCfi.lean:921-940`; `FoModTwo.lean:1058-1064`), but the general strict ladder is **UNVERIFIED**. |
| Descriptive-complexity ladder | Add ordered edges FO→FO(LFP)→P, ESO↔NP, FO(PFP)↔PSPACE, FO(TC)↔NL, FO(DTC)↔L, and Σ¹ₖ↔PH with the hypotheses cited in T2.8. Do not add unordered versions without the corresponding theorems. |
| `resolution → cdcl` and `cdcl → resolution` as **p-simulations** | Both directions have results under different schemes: CDCL simulates resolution (`C/Logics/Propositional/Resolution/CDCLSimulation.lean:506-548`), and resolution simulates CDCL (`:646-652` in `Resolution/CDCL.lean`). |
| `resolution → ls`, `resolution → pcr`, `frege/ef → ips` | LS simulates resolution (`Algebraic/LovaszSchrijver.lean:637-666`); PCR simulates resolution (`Algebraic/PolynomialCalculus/Resolution.lean:259-267`); IPS simulations of EF/Frege are at `Algebraic/IPS/ExtendedFrege.lean:1897-1943`. |
| `frege → extended-frege` as p-simulation | `EF.proofSystem.PSimulates Frege.proofSystem` at `ExtendedFrege/CookReckhow.lean:474`. |
| LRUP/LRAT ↔ clausal VeriPB | Linear simulations in both directions for the clausal fragment at `PseudoBoolean/ToLRAT.lean:487-515`; full LRAT requires the separate `checkRed` route noted at `:503-510`. |
| SOS/PC separation | `exists_threeXOR_psatz_exp_size_and_pc_separation` at `Algebraic/SumOfSquares/SizeDegree.lean:974-990` supports a separation edge, not a general p-simulation. |
| LTL → ω-regular → S1S | LTL has Büchi compilation (`C/Logics/Temporal/LTLToBuchiAndSatisfiability.lean:367-390,568-570`); S1S↔ω-regular is `WordMSO/BuchiOmega.lean:784-890`. A direct LTL→S1S theorem was not found, so use the two-step route or mark the direct edge UNVERIFIED. |
| Modal/BTL standard translation to FO/FO² | **UNVERIFIED.** Only `CSwL/CSwL/Logic/Logics-that-are-weaker-than-FOL.md:12-17` states it; no Lean translation was found. |

## T4. Granularity proposal

The source tables are `D/02-all-logics-table.md:5-31` (27 merged matrix rows) and `D/01-chatgpt/O1.md:148-163` (section 4 comparison table). The following splits preserve logical identity while keeping implementation-specific calculi and semantics as separate nodes.

### T4.1 The 27 merged matrix rows

| Merged row | Proposed nodes and repos | Edges to retain/add |
|---|---|---|
| CPC / CL | `cpc` (CSwL,F,P,L,C,U), plus `cpc-hilbert`, `cpc-lk`, `cpc-nd`, `cpc-tait` where applicable | Soundness/completeness from each calculus to `cpc`; `ipc ⪯ cpc` only as non-strict until strictness is proved (`F/Propositional/Hilbert/Basic.lean:89-90`). |
| IPC / IL | `ipc` (F,P,L,C,U), `lj`, `heyting-kripke`, `glivenko`, `gmt-s4` | LJ/ND soundness; Glivenko and GMT translation edges from T3.3. |
| MPC / ML | `mpc` (F,P), separate `ljm` (U) | `ljm → inc` conservative extension (`U/Logics/INCConservative.lean:464-467`); no full-LJ conservativity edge. |
| Prop Proof Complexity | Separate `resolution`, `frege`, `extended-frege`, `cutting-planes`, `polynomial-calculus`, `nullstellensatz`, `sum-of-squares`, `stabbing-planes`, `linear-equational`, `parity`, `line-proof`, `pseudo-boolean`, `ips`, `ls`, `pcr`, `cdcl`, `redundancy`, `plaisted-greenbaum` (all C) | `proof-calculus-for` to CPC UNSAT and the p-simulation/separation edges in T3.3. |
| QBF | `qbf` (C), `sigma-three`, `pi-three` (C) | Quantifier-free `ofCNF` fragment/translation (`QBF.lean:340-344,420-433`); do not use an unproved general `ssub`. |
| FOL (Classical) | `fol-classical` (CSwL,F,P,C), `fol-lk`, `fol-tarski`, `fol-finite-model`, `fol-interpretation` | LK/Tarski semantics and interpretation edges (`F/FirstOrder/LK/Basic.lean:60`; `LK/Interpretation.lean:15,78,395-465`). |
| IFOL / LJ | `ifol` (F,P), `lj`, `ifol-kripke`, `godel-gentzen` | LJ/Kripke semantics and Gödel–Gentzen translation (`F/FirstOrder/LJ/Basic.lean:46`; `LJ/GoedelGentzen.lean:209-213`). |
| FO(LFP/TC/k) | `fo-lfp`, `fo-ifp`, `fo-pfp`, `fo-tc`, `fo-dtc`, `fo-k`, `c-k` (all C) | FO embeddings per operator; IFP↔LFP on finite structures; ordered complexity equivalences from T2.8. |
| SOL | `sol`, `eso`, `monadic-eso`, `eso-horn`, `eso-krom`, `sigma1-1`…`sigmak-1`, `so-lfp`, `so-tc`, `z2`, `aca0`, `sol-lk`, `sol-tarski` (F,P,C; CSwL pedagogical SOL) | ESO→SO, SO→SO(LFP), Horn/Krom→ESO, Krom→FO(TC), and the ordered descriptive-complexity edges. |
| MSO / S2S | `word-mso`, `s1s`, `tree-mso`, `s2s`, `finite-word-fo`, `omega-fo`, `star-free`, `word-mso-buchi`, `tree-automata` (C) | S1S↔ω-regular, FO[<]→star-free, LTL→ω-regular→S1S; no unproved SOL/word/tree edges. |
| CLL | `cll-cslib` (L), `cll-unity-llk` (U), `cll-phase` (L) | Cslib MLL fragment→`cll-cslib` (`L/.../CLL/MLL.lean:177-184`); no CLC→LLK fragment edge. |
| MLL | `mll-cslib` (L), `mll-pre855` (P), `mll-goi` (P) | `mll-cslib → cll-cslib`; pre-855 MLL/MELL relation remains UNVERIFIED. |
| MELL | `mell-pre855` (P); proposed `mell-cslib` only if a dedicated fragment is added | No verified cslib MELL fragment currently (`L/.../CLL/Basic.lean:29`); no unproved MLL→MELL edge. |
| ILL / Affine / Relevance | `ill-unity-llj`, `ill-extended-rho`, `ill-extended-iota`, `il-lj`, `il-ljm`, `inc`, `relevance-r-chain`, `relevance-lr-chain`, `sugihara-matrix`, `girard-quantale`, `star-autonomous`, `bicartesian-closed`, `okada`, `thin-polycategory` (all U) | Translations and conservativity exactly as in T2.4; LR→→LJ/LK (`U/Relevance/Embeddings.lean:64,85`). No separate affine system was verified. |
| Modal (K, Kₘ, Cube) | `modal-km`, `modal-cube-k`, `modal-cube-t`, `modal-cube-b`, `modal-cube-d`, `modal-cube-s4`, `modal-cube-s5`, etc. (L,F,C; ALC reuses L) | Only proved cube inclusions; ALC/HML specialization; GMT IPC→S4; K4→GL and S4→Grz only after suitable nodes/theorems. |
| Provability (GL/Grz) | `gl`, `gl-alpha-X`, `gl-beta-X`, `gl-plus-box-bot-n`, `grz`, `s`, `d`, `a`, `pl(T)`, `pl(T,U)` (F) | All T2.7 equivalences/inclusions; conditional A/D strictness; arithmetization/provability-logic-of edges. |
| ALC | `alc-concept`, `alc-tbox`, `alc-abox` (alc) | Specialization/translation to `modal-km`; ALC reuses cslib modal definitions (`alc/Alc/Basic.lean:8-18`). |
| HML | `hml`, `hml-lts`, `hml-bisimulation` (L) | HML→modal-km specialization (`L/Logics/HML/Basic.lean:59,68-76`). |
| BTL | `btl-tense`, `btl-model` (L) | BTL→modal-km specialization; remove the reverse strict-strength edge (`L/Logics/BTL/Basic.lean:45-48,76-82`). |
| LTL | `ltl`, `ltl-buchi`, `ltl-sat` (C) | LTL→ω-regular→S1S; no finite-WordMSO/Kamp edge without a new ω-word semantics. |
| K3 | `k3-algebra` (L), `k3-nd` (M), `k3-sequent` (M), `k3-matrix` (C) | Matrix specializations and K3 no-tautology theorem (`M/Logics/Kleene/Semantics.lean:205-218`); M reuses L. |
| LP / FDE / Many-Valued | `lp`, `fde`, `belnap-dunn`, `infinite-valued`, `single-designated-matrix`, `paraconsistent-matrix` (C) | Per-matrix consequence relations only; CPC/FDE/K3/LP edges remain UNVERIFIED until proved. |
| Hoare / WP | `hoare`, `wp`, `cost-hoare`, `program-wp` (C) | `uses-predicates-over` Lean `Prop`; no FOL/HOL assertion-language edge (`C/DataStructure/StateTransition/Hoare.lean:49-52`). |
| Sea Battle | Reclassify as `battleship-grammar` (CSwL) | Remove `sea-battle → btl`; a future-contingents logic is **not present** (`CSwL/CSwL/SeaBattle.lean:13-40,61-81`). |
| ILᵉ | `il-extended-inc`, `il-unlinearisation` (U) | `ILe.T` to ILLᵉ and `UnlinConservative` with its ρ/ι status (`U/Logics/Diagram.lean:265-267`). |
| ILLᵉ (ι / ρ) | `ill-extended-rho` (`ι=false`), `ill-extended-iota` (`ι=true`) (U) | `ILL.embed` to each; conservativity only for ρ as proved (`U/Logics/ILLConservative.lean:641-643`). |
| HOL | `hol-cswl-sttt` (CSwL, pedagogical); `tol-documentation` separately | No SOL→HOL edge. Lean’s own logic is not a separate repo definition (`CSwL/CSwL/Logic/HOL.lean:112-151`; `Logic/TOL.md:1-57`). |

### T4.2 The ten section-4 rows

| Section-4 row | Required split / correction |
|---|---|
| Classical logic | Use the CPC row above; separate proof calculi rather than treating all classical formalizations as one system (`D/01-chatgpt/O1.md:148-163`). |
| Intuitionistic logic | Use `ipc` plus LJ/Heyting/Kripke/Glivenko/GMT nodes; unity `IL` is propositional, not IFOL. |
| Minimal logic | Keep Foundation `mpc` separate from unity `ljm`; only `ljm → inc` conservativity is proved (`U/Logics/Diagram.lean:118-121`). |
| First-order logic | Split FO syntax, LK, Tarski semantics, finite-model theory, and interpretation frameworks (`F/FirstOrder/LK/Basic.lean:60`; `LK/Interpretation.lean:15`). |
| Second-order logic | Split full SO, ESO/Horn/Krom/Σ¹ₖ, SO(LFP), SO(TC), Z₂/ACA₀, and pedagogical CSwL SOL (`F/SecondOrder/Syntax/Formula.lean:16`; `C/Logics/SecondOrder/Alternation.lean:83-120`). |
| Linear logic | Split cslib CLL/MLL, pre-855 MLL/MELL/LL-FO/GoI, and unity ILL/ILLᵉ/CLL/CLC/LLK/IL/LJm/INC/relevance (`P/LinearLogic/LL/FirstOrder/Calculus.lean:46`; `U/Logics/Calculi.lean:131,168,235,382`). |
| Modal logic | Split Kₘ and each cube member; ALC/HML are specializations, and GL/Grz require K4/S4 nodes (`L/Logics/Modal/Unimodal/Cube.lean:28-97`; `F/ProvabilityLogic/GL/Basic.lean:17`). |
| HML | Keep HML separate from generic modal strength; use LTS semantics and specialization (`L/Logics/HML/Basic.lean:59,68-76`). |
| BTL | Keep tense logic separate and use BTL→modal specialization, not `modal → btl` strict inclusion (`L/Logics/BTL/Basic.lean:45-48`). |
| Kleene K3 | Split cslib algebra, manyvalued ND/sequent calculi, and frontier matrix semantics (`M/Logics/Kleene/Semantics.lean:193-218`; `C/Logics/Paraconsistent/TruthValue.lean:73`). |

### T4.3 Zoo-node granularity

1. **Arithmetic:** replace the broad `logicInfoId` merging with one node per raw theory key: `arith-eq`, `arith-r0`, `arith-r`, `arith-q`, `arith-pa-minus`, `arith-iopen`, `arith-isigma0`, `arith-idelta0`, `arith-isigma-plus0`, `arith-bsigma0`, `arith-bpi0`, `arith-isigma0-omega1`, `arith-ea`, and likewise for IΔ₁/BΣ₁/IΣ₁/IΣ⁺₁/IΣ₂/IΔ₂/BΣ₂/IΠ₁/IΠ₂/LΣ₁/LΠ₁/LΣ₂/PA/TA and each Con/Incon extension. The current metadata maps many raw keys to the same family id (`W/scripts/logic-zoo-builder.ts:26-118,1153-1163`). Keep `logicInfoId` only as a family annotation. Retain the verified arithmetic edges in T3.1 and add only independently proved missing relations.

2. **Provability:** use separate nodes for GL, GLα(X), GLβ(X), GL+□⊥(n), Grz, S, D, A, and every `PL(T)`/`PL(T,U)` pair appearing in `provability_logic.json`. Do not collapse them into one `provability` node; use the exact T2.7 edges and mark GLβ/Grz strictness UNVERIFIED where no theorem exists.

3. **FO/SO:** replace `fo-lfp-tc`, `fo-finite-var`, `sol`, `word-mso`, `tree-mso`, and `s2s` merged nodes with the operator/fragment nodes listed in T4.1. In particular, do not draw FO(LFP/TC)→SOL, WordMSO/TreeMSO/S2S→SOL, or word/tree/S2S embeddings until explicit translations exist (`C/Logics/SecondOrder/Basic.lean:183-190`; `LeastFixedPoint.lean:279-301`).

4. **Linear/logic unity:** replace `cll`, `mll`, `mell`, `ill`, `ille`, and `cll-neg` with repository-specific nodes and separate ρ/ι calculi. The current edges `zoo-3`–`zoo-6` mix different systems and must not be retained as strength edges (`U/Logics/Calculi.lean:131,168,235,382`; `L/Logics/LinearLogic/CLL/MLL.lean:35-41`).

5. **Many-valued/program arithmetic:** split K3/LP/FDE/infinite-valued matrices, Hoare/WP/CostHoare/Program-WP, VPV/Sazonov/KPT, and real polynomial/ETR/full-FO nodes. The current merged endpoints make `zoo-7`–`zoo-11`, `zoo-49`–`zoo-53` invalid as general claims (`C/Logics/Paraconsistent/InfiniteValued.lean:724-750`; `C/Logics/RealArithmetic/Basic.lean:43-80,121-124`).

6. **Non-logic/pedagogical entries:** remove `sea-battle` from the logic zoo and reclassify it as `battleship-grammar`; keep CSwL SOL/HOL/TOL explicitly marked pedagogical/documentation rather than compiled cross-library implementations (`CSwL/CSwL/SeaBattle.lean:13-40`; `CSwL/CSwL/Logic/HOL.lean:112-151`; `Logic/TOL.md:1-57`).
