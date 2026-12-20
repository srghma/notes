Here is the summary of all logics implemented across the six repositories, grouped by family, followed by a comparison of overlapping implementations.

---

### 1. Logics Implemented (Grouped by Family)

#### A. Classical, Intuitionistic, & Minimal Propositional Logic

- **Foundation** (`Foundation/Propositional/`):
  - `Entailment/` (`Minimal`, `Int`, `Cl`) — explicit separation of Minimal, Intuitionistic, and Classical entailment.
  - `Hilbert/Basic`, `LK/Basic`, `Boolean/` (`Basic`, `NNFormula`, `Tait`), `Heyting/Semantics`, `Dialectica/Basic`.
- **cslib** (`Cslib/Logics/Propositional/`):
  - `Defs`, `NaturalDeduction/Basic`, `NaturalDeduction/Lemmas` — intuitionistic natural deduction with extensions to classical logic via axiom sets.
- **cslib-frontier** (`CslibFrontier/Logics/Propositional/`):
  - `Semantics` (Heyting/Boolean), `CNF/`, `DNF/`, `QBF/`, `CSP/`, and **propositional proof complexity** systems: `Resolution`, `Frege/`, `ExtendedFrege/`, `CuttingPlanes/`, `LinearEquationalCalculus/`, `StabbingPlanes/`, `PseudoBoolean/`, `Algebraic/` (`PolynomialCalculus`, `Nullstellensatz`, `SumOfSquares`, `IPS`, `LovaszSchrijver`).
- **CSwL** (`CSwL/Logic/`):
  - `PL`, `Proof` — pedagogical propositional logic.

#### B. Linear Logic

- **cslib** (`Cslib/Logics/LinearLogic/CLL/`):
  - `Basic` (propositional Classical Linear Logic sequent calculus), `MLL` (multiplicative fragment), `EtaExpansion`, `PhaseSemantics/Basic`, `CutElimination` (currently has `TODO`s on `main`).
- **Foundation**: _(Previously had first-order LL, MLL, MELL, GoI, and coherence spaces, but these were removed in PR #855.)_

#### C. First-Order & Second-Order Logic

- **Foundation**:
  - `Foundation/FirstOrder/`: `LK/` (classical sequent calculus, completeness, cut-free/Hauptsatz), `LJ/` (intuitionistic sequent calculus), `Kripke/` (`Classical`, `Intuitionistic`), `Tarski/` (model theory), `Syntax/` (`Classical/`, `Intuitionistic/`).
  - `Foundation/SecondOrder/`: `LK/` (`Basic`, `RestrictedComprehension`), `Tarski/Basic`, `Syntax/`.
- **cslib-frontier**:
  - `CslibFrontier/Logics/FirstOrder/`: `Basic`, `EhrenfeuchtFraisse/`, `FiniteVariable/`, `Locality/` (Gaifman, Hanf), `ZeroOneLaw/`, `Trakhtenbrot/`, `Operator/` (`LeastFixedPoint`, `TransitiveClosure`, etc.), `Ordered/`, `QuantifierRank`, `Spectrum`.
  - `CslibFrontier/Logics/SecondOrder/`: `Basic`, `Existential`, `Monadic`, `Horn/`, `Krom/`, `S2S` (Rabin's theorem & decidability), `TreeMSO/`, `WordMSO/`, `LeastFixedPoint`.
- **CSwL** (`CSwL/Logic/`):
  - `FOL` — pedagogical first-order logic.

#### D. Modal, Temporal, Process, & Description Logics

- **cslib**:
  - `Cslib/Logics/Modal/`: `Basic`, `Semantics`, `Denotation`, `LogicalEquivalence`, `Unary/`, `Unimodal/` (`Cube` covering 15 standard modal systems like K, T, B, D, S4, S5).
  - `Cslib/Logics/HML/Basic`: Hennessy–Milner Logic (modal logic for labelled transition systems / bisimilarity).
  - `Cslib/Logics/BTL/Basic`: Basic Temporal Logic (future and past modalities).
- **alc** (`Alc/Basic`):
  - Description logic **ALC** (TBox, ABox, Kripke semantics, entailment), encoded as a fragment of CSLib's multimodal logic $K_m$.
- **cslib-frontier** (`CslibFrontier/Logics/Temporal/`):
  - `LTLToBuchiAndSatisfiability` — Linear Temporal Logic (LTL) with trace semantics, Büchi automata compilation, and satisfiability/validity.
- **Foundation** (`Foundation/ProvabilityLogic/`):
  - **Provability logics**: `GL/`, `GLAlpha/`, `GLBeta/`, `GLPlusBoxBot/`, `Grz/`, `S/`, `D/`, `A/` (with Gentzen calculi, Kripke semantics, Solovay arithmetic interpretations, and classification).

#### E. Many-Valued & Paraconsistent Logics

- **manyvalued** (`Manyvalued/Logics/Kleene/`):
  - Strong Kleene **K3**: `Semantics`, `SignedFormula`, `Topology`, `NaturalDeduction/` (`Basic`, `Soundness`, `Completeness`), `SequentCalculus/` (`Basic`, `Soundness`, `Completeness`, `Compactness`, `Decidability`).
- **cslib** (`Cslib/Logics/Kleene/Basic`):
  - Kleene three-valued logic (`false`, `unknown`, `true` with truth/information orders).
- **cslib-frontier** (`CslibFrontier/Logics/Paraconsistent/`):
  - `TruthValue`, `InfiniteValued` — parameterized truth-value algebra $\operatorname{TruthValue}(\iota)$ recovering classical logic, K3/LP-like structures, Belnap–Dunn 4-valued logic, and infinite-valued paraconsistent/paracomplete matrices.

---

### 2. Differences Between Overlapping Implementations

| Logic                                | Repositories                                    | Key Differences                                                                                                                                                                                                                                                                                                                                         |
| :----------------------------------- | :---------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Propositional Logic**              | `Foundation`, `cslib`, `cslib-frontier`, `CSwL` | **Foundation** separates Minimal/Int/Classical via entailment typeclasses and provides Hilbert, LK, Tait, and Dialectica systems. **cslib** uses intuitionistic natural deduction. **cslib-frontier** focuses on Heyting/Boolean semantics, SAT/QBF, and proof complexity (Resolution, Frege, Polynomial Calculus, SOS, etc.). **CSwL** is pedagogical. |
| **First-Order & Second-Order Logic** | `Foundation`, `cslib-frontier`, `CSwL`          | **Foundation** formalizes proof theory (LK, LJ, cut-elimination, completeness, Kripke/Tarski semantics). **cslib-frontier** focuses on finite-model theory, expressiveness, Ehrenfeucht–Fraïssé games, locality, Trakhtenbrot's theorem, and automata-theoretic MSO/S2S. **CSwL** is pedagogical.                                                       |
| **Modal & Temporal Logic**           | `cslib`, `Foundation`, `cslib-frontier`, `alc`  | **cslib** provides general multimodal/unimodal frameworks (15-system cube), HML, and BTL. **alc** builds description logic ALC directly on top of cslib's $K_m$. **Foundation** specializes in provability logics (GL, Grz, S, D) with Solovay arithmetic interpretations. **cslib-frontier** focuses on LTL-to-Büchi compilation and satisfiability.   |
| **Many-Valued (Kleene K3)**          | `manyvalued`, `cslib`, `cslib-frontier`         | **cslib** defines the basic K3 truth values and orders. **manyvalued** is a full proof-theoretic development of K3 (3-sided sequent calculus, natural deduction, soundness, completeness, compactness, decidability). **cslib-frontier** generalizes beyond K3 to an arbitrary-index truth-value lattice covering LP and Belnap–Dunn 4-valued logic.    |

### F. Unity of Logic: sequent-calculus formalizations

The additional repository `lean-melearning-2001.06138-sequent-calculi-for-a-unity-of-logic` is included as **Unity of Logic**. Its `RequestProject/Logics/Formulas.lean` defines the formula grammars for CL, IL, ILL, ILLᵉ, CLL, ILᵉ, and CLL⁻. `Calculi.lean` defines LK, LJ, LLJ, ILC, LLK, INC, and CLC. `Translations.lean`, `Diagram.lean`, and `map-of-grammars.typ` document and formalize the translations and relationships. The matrix links representative grammar and calculus declarations rather than treating the Typst diagram as Lean code.

### G. Foundation before PR #855

`Foundation-pre-855` is an independent checkout at `1defcb8a61659798987058f3923c73dde66e75d6`, the parent of commit `ad73947` (`remove: linear logic & coherence space (#855)`). The current Foundation checkout is tracked separately. The historical tree contains first-order linear-logic syntax and calculus, MLL and MELL propositional developments, Geometry of Interaction, and coherence-space semantics. These historical sources are not evidence that the same developments remain in current Foundation.

### H. Higher-Order Logic (HOL) search

The scanner searches Lean and documentation sources in all eight repository trees for the uppercase acronym `HOL`, the phrase “higher-order logic” / “higher order logic”, and `HigherOrderLogic`. Matches include repository, file, line, and source excerpt in `projects-with-logics-dirs-and-files.json`. The acronym search is case-sensitive so ordinary identifiers such as `hol` do not create noise. Search hits are evidence of terminology, not proof of a formalized logic. HOL remains a separate row from SOL and MSO/S2S.
