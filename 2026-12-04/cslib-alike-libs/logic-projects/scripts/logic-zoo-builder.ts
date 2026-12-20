import {
	REPO_IDS,
	type LogicCategory,
	type LogicInfoPayload,
	type LogicZooEdge,
	type LogicZooNode,
	type LogicZooPayload,
	type LogicZooRawEdge,
	type RepoId,
	type ZooCluster,
	type ZooEdgeSource,
	type ZooEdgeType
} from '../src/lib/data/types';

export const OMITTED_ARITHMETIC_KEYS = [
	'{FFL.FirstOrder.Arithmetic.PeanoMinus.finite.toFinset.conj}'
];

interface ArithmeticNodeMeta {
	label: string;
	subtitle: string;
	logicInfoId: string;
	goedelIncompleteness?: boolean;
}

const ARITHMETIC_META: Record<string, ArithmeticNodeMeta> = {
	'𝗘𝗤 ℒₒᵣ': {
		label: 'EQ ℒₒᵣ',
		subtitle: 'Pure equality theory in arithmetic language ℒₒᵣ',
		logicInfoId: 'arith-r0-q'
	},
	'𝗥₀': {
		label: 'R₀',
		subtitle: 'Weakest arithmetic theory R₀ (without full bounded-quantifier axiom)',
		logicInfoId: 'arith-r0-q'
	},
	'𝗥': {
		label: 'R',
		subtitle: 'Tarski–Mostowski–Robinson essentially undecidable arithmetic R',
		logicInfoId: 'arith-r0-q',
		goedelIncompleteness: true
	},
	'𝗤': {
		label: 'Q',
		subtitle: 'Robinson Arithmetic Q (finitely axiomatized, G1 holds)',
		logicInfoId: 'arith-r0-q',
		goedelIncompleteness: true
	},
	'𝗣𝗔⁻': {
		label: 'PA⁻',
		subtitle: 'Peano Minus (non-negative discrete ordered semiring)',
		logicInfoId: 'arith-pa-minus-iopen',
		goedelIncompleteness: true
	},
	'𝗜𝗢𝗽𝗲𝗻': {
		label: 'IOpen',
		subtitle: 'Open (quantifier-free) induction over PA⁻',
		logicInfoId: 'arith-pa-minus-iopen',
		goedelIncompleteness: true
	},
	'𝗜𝚺₀': {
		label: 'IΣ₀',
		subtitle: 'Bounded induction for Σ₀ (Δ₀) formulas',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗜𝚫₀': {
		label: 'IΔ₀',
		subtitle: 'Bounded induction for Δ₀ formulas (≊ IΣ₀)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗜𝚺⁺₀': {
		label: 'IΣ⁺₀',
		subtitle: 'Broad Σ₀ induction (≊ IΣ₀)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗕𝚺0': {
		label: 'BΣ₀',
		subtitle: 'Bounded Σ₀ collection (≊ BΣ₁)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗕𝚷0': {
		label: 'BΠ₀',
		subtitle: 'Bounded Π₀ collection (≊ BΣ₁)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗜𝚺₀ ∪ 𝝮₁': {
		label: 'IΣ₀ + Ω₁',
		subtitle: 'Bounded arithmetic with smash function ω₁ (polynomial growth)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗘𝗔': {
		label: 'EA',
		subtitle: 'Elementary Arithmetic (IΣ₀ + exp totality)',
		logicInfoId: 'arith-isigma0-ea',
		goedelIncompleteness: true
	},
	'𝗜𝚫₁': {
		label: 'IΔ₁',
		subtitle: 'Induction for Δ₁-provable predicates',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗕𝚺₁': {
		label: 'BΣ₁',
		subtitle: 'Σ₁ collection scheme over IΣ₀',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚺₁': {
		label: 'IΣ₁',
		subtitle: 'Σ₁ induction (base theory for Gödel G2 & Solovay)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚷₁': {
		label: 'IΠ₁',
		subtitle: 'Π₁ induction (≊ IΣ₁)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚺⁺₁': {
		label: 'IΣ⁺₁',
		subtitle: 'Broad Σ₁ induction (≊ IΣ₁)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗟𝚺1': {
		label: 'LΣ₁',
		subtitle: 'Σ₁ least-number principle (≊ IΣ₁)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗟𝚷1': {
		label: 'LΠ₁',
		subtitle: 'Π₁ least-number principle (≊ IΣ₁)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚫 2': {
		label: 'IΔ₂',
		subtitle: 'Induction for Δ₂ predicates',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗕𝚺2': {
		label: 'BΣ₂',
		subtitle: 'Σ₂ collection scheme',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗕𝚷1': {
		label: 'BΠ₁',
		subtitle: 'Π₁ collection scheme (≊ BΣ₂)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚺2': {
		label: 'IΣ₂',
		subtitle: 'Σ₂ induction',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗜𝚷2': {
		label: 'IΠ₂',
		subtitle: 'Π₂ induction (≊ IΣ₂)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗟𝚺2': {
		label: 'LΣ₂',
		subtitle: 'Σ₂ least-number principle (≊ IΣ₂)',
		logicInfoId: 'arith-isigma1-2',
		goedelIncompleteness: true
	},
	'𝗣𝗔': {
		label: 'PA',
		subtitle: 'Full First-Order Peano Arithmetic',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	},
	'𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁': {
		label: 'IΣ₁ + Con(IΣ₁)',
		subtitle: 'IΣ₁ extended with its own consistency sentence',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	},
	'𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Incon 𝗜𝚺₁': {
		label: 'IΣ₁ + ¬Con(IΣ₁)',
		subtitle: 'IΣ₁ extended with its own inconsistency sentence (ω-inconsistent)',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	},
	'𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔': {
		label: 'PA + Con(PA)',
		subtitle: 'PA extended with Con(PA)',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	},
	'𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔': {
		label: 'PA + ¬Con(PA)',
		subtitle: 'PA extended with ¬Con(PA) (consistent by Gödel G2)',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	},
	'𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔)':
		{
			label: 'PA + Con(PA) + ¬Con(PA+Con)',
			subtitle: 'Iterated consistency + inconsistency extension of PA',
			logicInfoId: 'arith-pa-ta',
			goedelIncompleteness: true
		},
	'𝗧𝗔': {
		label: 'TA',
		subtitle: 'True Arithmetic Th(ℕ) (complete non-axiomatizable theory)',
		logicInfoId: 'arith-pa-ta',
		goedelIncompleteness: true
	}
};

interface ManualNodeSpec {
	id: string;
	label: string;
	subtitle: string;
	family: LogicCategory;
	cluster: ZooCluster;
	logicInfoId: string;
	sourceNote?: string;
	goedelIncompleteness?: boolean;
}

const NON_ARITHMETIC_NODES: ManualNodeSpec[] = [
	// Propositional, Linear, & Many-Valued
	{
		id: 'mpc',
		label: 'MPC / ML',
		subtitle: 'Minimal Propositional Logic (LJᵐ, no ex falso)',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'mpc'
	},
	{
		id: 'ipc',
		label: 'IPC / LJ',
		subtitle: 'Intuitionistic Propositional Logic',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'ipc'
	},
	{
		id: 'ile',
		label: 'ILᵉ (INC)',
		subtitle: 'Extended Intuitionistic Logic (conservative over MPC)',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'ile',
		sourceNote: 'Unity of Logic Diagram'
	},
	{
		id: 'cpc',
		label: 'CPC / LK',
		subtitle: 'Classical Propositional Logic',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'cpc'
	},
	{
		id: 'prop-proof-complexity',
		label: 'Prop. Proof Calculi',
		subtitle: 'Resolution, Frege, EF, Cutting Planes, Algebraic (for CPC)',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'prop-proof-complexity'
	},
	{
		id: 'qbf',
		label: 'QBF',
		subtitle: 'Quantified Boolean Formulas (PSPACE-complete)',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'qbf'
	},
	{
		id: 'boolean-clones',
		label: 'Boolean Clones',
		subtitle: "Post's Lattice of Boolean functional clones",
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'boolean-clones'
	},
	{
		id: 'polymorphism',
		label: 'Polymorphisms',
		subtitle: 'Relational polymorphisms & symmetric CSP algebras',
		family: 'propositional',
		cluster: 'propositional-linear',
		logicInfoId: 'polymorphism'
	},
	{
		id: 'ill',
		label: 'ILL / LLJ',
		subtitle: 'Intuitionistic Linear Logic',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'ill'
	},
	{
		id: 'ille',
		label: 'ILLᵉ (ρ / ι)',
		subtitle: 'Extended Intuitionistic Linear Logic (ILC / ILC_ι)',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'ille',
		sourceNote: 'Unity of Logic Diagram'
	},
	{
		id: 'cll-neg',
		label: 'CLL⁻ (CLC)',
		subtitle: 'Classical Linear Logic without Polarities',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'cll-neg',
		sourceNote: 'Unity of Logic Diagram'
	},
	{
		id: 'mll',
		label: 'MLL',
		subtitle: 'Multiplicative Linear Logic (⊗, ⅋, 1, ⊥)',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'mll'
	},
	{
		id: 'mell',
		label: 'MELL',
		subtitle: 'Multiplicative Exponential Linear Logic (+ !, ?)',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'mell'
	},
	{
		id: 'cll',
		label: 'CLL (LLK)',
		subtitle: 'Full Propositional Classical Linear Logic (+ &, ⊕)',
		family: 'linear',
		cluster: 'propositional-linear',
		logicInfoId: 'cll'
	},
	// Many-Valued & Temporal
	{
		id: 'k3',
		label: 'K3 (Strong Kleene)',
		subtitle: 'Three-valued logic with non-designated middle value',
		family: 'many-valued',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'k3'
	},
	{
		id: 'lp-fde',
		label: 'LP / FDE / ∞-Valued',
		subtitle: 'Paraconsistent TruthValue ι (LP, Belnap–Dunn, infinite)',
		family: 'many-valued',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'lp-fde'
	},
	{
		id: 'hml',
		label: 'HML',
		subtitle: 'Hennessy–Milner Logic (action-indexed modalities over LTS)',
		family: 'temporal-process',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'hml'
	},
	{
		id: 'btl',
		label: 'BTL (Tense)',
		subtitle: 'Basic Temporal Logic with future & past modalities',
		family: 'temporal-process',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'btl'
	},
	{
		id: 'ltl',
		label: 'LTL',
		subtitle: 'Linear Temporal Logic on ω-traces (≡ FO[<] on ω)',
		family: 'temporal-process',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'ltl'
	},
	{
		id: 'sea-battle',
		label: 'Sea Battle',
		subtitle: 'Pedagogical branching-time / future-contingent example',
		family: 'temporal-process',
		cluster: 'temporal-manyvalued',
		logicInfoId: 'sea-battle'
	},
	// Modal & Provability
	{
		id: 'modal',
		label: 'Modal (K, Km, Cube)',
		subtitle: 'Normal & multimodal logics (K, T, K4, S4, S5)',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'modal'
	},
	{
		id: 'alc',
		label: 'ALC',
		subtitle: 'Description Logic ALC (syntactic variant of K_m)',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'alc'
	},
	{
		id: 'prov:GL',
		label: 'GL',
		subtitle: 'Gödel–Löb provability logic (≊ PL(PA))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:GLPlusBoxBot1',
		label: 'GL + □⊥',
		subtitle: 'GL + inconsistency axiom (≊ PL(PA + ¬Con(PA)))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:GLAlpha0',
		label: 'GLα {0}',
		subtitle: 'GL + ¬□⊥ (≊ PL(PA, PA + Con(PA)))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:A',
		label: 'A (Artemov)',
		subtitle: 'GL + {¬□ⁿ⊥} (≊ PL(PA, PA + Con_ω(PA)))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:D',
		label: 'D',
		subtitle: 'Dzhaparidze logic (≊ PL(PA, PA + Rfn_Σ₁(PA)))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:S',
		label: 'S (Solovay)',
		subtitle: 'GL + □A → A (≊ PL(PA, TA))',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	{
		id: 'prov:Grz',
		label: 'Grz',
		subtitle: 'Grzegorczyk reflexive provability logic (S4 + Grz)',
		family: 'modal-provability',
		cluster: 'modal-provability',
		logicInfoId: 'provability',
		sourceNote: 'Foundation/Zoo/provability_logic.typ'
	},
	// FOL, SOL, HOL & Program Logics
	{
		id: 'ifol',
		label: 'IFOL / LJ',
		subtitle: 'Intuitionistic First-Order Logic (HA triggers G1/G2)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'ifol',
		goedelIncompleteness: true
	},
	{
		id: 'fo-finite-var',
		label: 'FO^k / C^k',
		subtitle: 'k-variable & counting FOL (FO² decidable; FO³+ expresses Q)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'fo-finite-var',
		goedelIncompleteness: true
	},
	{
		id: 'fol-classical',
		label: 'FOL (Classical)',
		subtitle: 'Classical First-Order Logic (complete; with Q/PA triggers G1/G2)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'fol-classical',
		goedelIncompleteness: true
	},
	{
		id: 'fo-lfp-tc',
		label: 'FO(LFP / TC)',
		subtitle: 'FOL with least fixed-point & transitive closure (P on ordered)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'fo-lfp-tc',
		goedelIncompleteness: true
	},
	{
		id: 'word-mso',
		label: 'WordMSO',
		subtitle: 'Monadic Second-Order Logic on finite words (Büchi–Elgot)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'word-mso'
	},
	{
		id: 'tree-mso',
		label: 'TreeMSO',
		subtitle: 'Monadic Second-Order Logic on finite trees',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'tree-mso'
	},
	{
		id: 's2s',
		label: 'S2S',
		subtitle: "Monadic SO on infinite binary trees (Rabin's theorem)",
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 's2s'
	},
	{
		id: 'sol',
		label: 'SOL',
		subtitle: 'Second-Order Logic (categoricity of PA, G1/G2)',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'sol',
		goedelIncompleteness: true
	},
	{
		id: 'hol',
		label: 'HOL',
		subtitle: 'Higher-Order Logic / Simple Type Theory',
		family: 'first-second-order',
		cluster: 'fol-sol-hol',
		logicInfoId: 'hol',
		goedelIncompleteness: true
	},
	{
		id: 'bounded-arith-vpv',
		label: 'VPV',
		subtitle: 'Cook–Nguyen two-sorted bounded arithmetic (P-time reasoning)',
		family: 'program-arithmetic',
		cluster: 'arithmetic',
		logicInfoId: 'bounded-arith-vpv',
		goedelIncompleteness: true
	},
	{
		id: 'real-arithmetic',
		label: 'RealArith / ETR',
		subtitle: 'Existential & First-Order Theory of (ℝ, +, ·, <) (decidable)',
		family: 'program-arithmetic',
		cluster: 'fol-sol-hol',
		logicInfoId: 'real-arithmetic'
	},
	{
		id: 'hoare-wp',
		label: 'Hoare / WP',
		subtitle: 'Hoare, CostHoare, & Weakest-Precondition program calculi',
		family: 'program-arithmetic',
		cluster: 'fol-sol-hol',
		logicInfoId: 'hoare-wp'
	}
];

interface ManualEdgeSpec {
	from: string;
	to: string;
	type: ZooEdgeType;
	source: ZooEdgeSource;
	label?: string;
	note?: string;
}

const MANUAL_EDGES: ManualEdgeSpec[] = [
	// Propositional & Linear hierarchy
	{
		from: 'mpc',
		to: 'ipc',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'IPC extends MPC with ex falso quodlibet (⊥ → A).'
	},
	{
		from: 'ipc',
		to: 'cpc',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'CPC extends IPC with Excluded Middle / Double-Negation Elimination.'
	},
	{
		from: 'mpc',
		to: 'ile',
		type: 'ssub',
		source: 'unity-of-logic',
		label: 'conservative ext.',
		note: 'ILᵉ (INC) conservatively extends minimal logic LJᵐ (IL.incConservativeMin), not full LJ.'
	},
	{
		from: 'ill',
		to: 'ille',
		type: 'ssub',
		source: 'unity-of-logic',
		label: 'conservative ext.',
		note: 'ILLᵉ_ι extends ILL with ?, ⅋, ⊥, 1, 0.'
	},
	{
		from: 'mll',
		to: 'mell',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'MELL extends MLL with exponentials (!, ?).'
	},
	{
		from: 'mell',
		to: 'cll',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'CLL extends MELL with additive connectives (&, ⊕, 1, 0).'
	},
	{
		from: 'cll-neg',
		to: 'cll',
		type: 'ssub',
		source: 'unity-of-logic',
		note: 'CLL⁻ is the polarity-free negative fragment (∧, ⊕, ↬, !) of full CLL.'
	},
	{
		from: 'k3',
		to: 'cpc',
		type: 'ssub',
		source: 'cross-library',
		note: 'Every K3-valid entailment Γ ⊢ A is classically valid (K3 has no tautologies).'
	},
	{
		from: 'lp-fde',
		to: 'cpc',
		type: 'ssub',
		source: 'cross-library',
		note: 'Paraconsistent LP / FDE consequence is strictly weaker than CPC (Modus Ponens / EFQ fail).'
	},
	{
		from: 'boolean-clones',
		to: 'cpc',
		type: 'sub',
		source: 'cslib-hierarchy',
		note: 'Boolean clones classify closed subsets of Boolean operations (full clone Ω = CPC).'
	},
	{
		from: 'boolean-clones',
		to: 'polymorphism',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'Boolean clones are polymorphisms on the 2-element domain; IsPolymorphism generalizes to arbitrary D.'
	},
	{
		from: 'prop-proof-complexity',
		to: 'cpc',
		type: 'sub',
		source: 'cslib-hierarchy',
		label: 'proof calculi for',
		note: 'Resolution, Frege, EF, and Cutting Planes formalize proof complexity of CPC UNSAT/tautologies.'
	},
	{
		from: 'cpc',
		to: 'qbf',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'QBF extends CPC formulas with Boolean quantifiers ∀p, ∃p.'
	},

	// Unity of Logic translations
	{
		from: 'ipc',
		to: 'ill',
		type: 'translation',
		source: 'unity-of-logic',
		label: 'Girard (ff-free)',
		note: 'Girard embedding of ff-free IL formulas into ILL.'
	},
	{
		from: 'ile',
		to: 'ille',
		type: 'translation',
		source: 'unity-of-logic',
		label: '𝒯_! (unlinearisation)',
		note: 'ILe.T embeds ILᵉ (INC) into ILLᵉ_ι (ILC_ι): Δ ⊢ Γ ↦ !𝒯(Δ) ⊢ 𝒯(Γ).'
	},
	{
		from: 'cll-neg',
		to: 'ille',
		type: 'translation',
		source: 'unity-of-logic',
		label: '𝒯_? (classicalisation)',
		note: 'CLLneg.T embeds CLL⁻ (CLC) into ILLᵉ_ι (ILC_ι): Δ ⊢ Γ ↦ 𝒯(Δ) ⊢ ?𝒯(Γ).'
	},
	{
		from: 'cpc',
		to: 'ile',
		type: 'translation',
		source: 'unity-of-logic',
		label: '𝒯_? (classicalisation)',
		note: 'CL.Twn embeds CPC (LK) into ILᵉ (INC): Δ ⊢ Γ ↦ 𝒯(Δ) ⊢ ?𝒯(Γ).'
	},
	{
		from: 'cpc',
		to: 'cll-neg',
		type: 'translation',
		source: 'unity-of-logic',
		label: '𝒯_! (unlinearisation)',
		note: 'CL.Tbang embeds CPC (LK) into CLL⁻ (CLC): Δ ⊢ Γ ↦ !𝒯(Δ) ⊢ 𝒯(Γ).'
	},

	// First-order, Second-order, Higher-order hierarchy
	{
		from: 'ipc',
		to: 'ifol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'IFOL extends IPC with first-order terms and quantifiers.'
	},
	{
		from: 'cpc',
		to: 'fol-classical',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'FOL extends CPC with first-order terms, equality, and quantifiers.'
	},
	{
		from: 'ifol',
		to: 'fol-classical',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'Classical FOL adds Excluded Middle / DNE to intuitionistic IFOL.'
	},
	{
		from: 'fo-finite-var',
		to: 'fol-classical',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'Finite-variable FO^k / counting C^k are strictly weaker expressive fragments of FOL.'
	},
	{
		from: 'fol-classical',
		to: 'fo-lfp-tc',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'FO(LFP/TC) adds fixed-point & transitive-closure operators (reachability is not FO-definable).'
	},
	{
		from: 'fo-lfp-tc',
		to: 'sol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'LFP/TC are definable in SOL, whereas full SOL captures NP (e.g. 3-colorability).'
	},
	{
		from: 'word-mso',
		to: 'sol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'WordMSO restricts SOL to unary predicates over finite words.'
	},
	{
		from: 'tree-mso',
		to: 'sol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'TreeMSO restricts SOL to unary predicates over finite trees.'
	},
	{
		from: 's2s',
		to: 'sol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'S2S restricts SOL to unary predicates over infinite binary trees.'
	},
	{
		from: 'word-mso',
		to: 'tree-mso',
		type: 'translation',
		source: 'cslib-hierarchy',
		label: 'words as unary trees',
		note: 'Finite words embed into finite trees as unary chains.'
	},
	{
		from: 'tree-mso',
		to: 's2s',
		type: 'translation',
		source: 'cslib-hierarchy',
		label: 'finite subtree embedding',
		note: 'Finite binary trees interpret inside the infinite binary tree of S2S.'
	},
	{
		from: 'sol',
		to: 'hol',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'HOL generalizes SOL predicates to arbitrary finite function types α → β.'
	},

	// Modal, Description, Temporal, & Provability
	{
		from: 'cpc',
		to: 'modal',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'Normal modal logic K extends CPC with □ and ◇.'
	},
	{
		from: 'alc',
		to: 'modal',
		type: 'sub',
		source: 'cross-library',
		note: 'ALC is a syntactic variant of multimodal K_m (contained in Modal Cube).'
	},
	{
		from: 'hml',
		to: 'modal',
		type: 'sub',
		source: 'cross-library',
		note: 'HML is action-indexed multimodal K_m over labelled transition systems.'
	},
	{
		from: 'modal',
		to: 'btl',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'BTL (tense logic) extends unimodal K with past-time modalities.'
	},
	{
		from: 'modal',
		to: 'fol-classical',
		type: 'ssub',
		source: 'cross-library',
		note: 'Via the Standard Translation, modal logic is the bisimulation-invariant fragment of FOL.'
	},
	{
		from: 'modal',
		to: 'fo-finite-var',
		type: 'translation',
		source: 'cross-library',
		label: 'Standard Trans. → FO²',
		note: 'K_m embeds into 2-variable FOL (FO²).'
	},
	{
		from: 'btl',
		to: 'fol-classical',
		type: 'ssub',
		source: 'cross-library',
		note: 'BTL embeds into FO² over a binary accessibility relation.'
	},
	{
		from: 'ltl',
		to: 'word-mso',
		type: 'ssub',
		source: 'cslib-hierarchy',
		note: 'By Kamp’s theorem LTL ≡ FO[<] on ω-words, strictly weaker than MSO (cannot count mod 2).'
	},
	{
		from: 'ltl',
		to: 'fol-classical',
		type: 'translation',
		source: 'cslib-hierarchy',
		label: 'Kamp: ≡ FO[<] on ω',
		note: 'Over ω-traces, LTL has the expressive power of first-order order logic FO[<].'
	},
	{
		from: 'sea-battle',
		to: 'btl',
		type: 'translation',
		source: 'cross-library',
		label: 'temporal example',
		note: 'Pedagogical branching-time example of future contingents.'
	},
	{
		from: 'modal',
		to: 'prov:GL',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'GL extends normal modal logic K4 with Löb axiom □(□A → A) → □A.'
	},
	{
		from: 'modal',
		to: 'prov:Grz',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Grz extends S4 with Grzegorczyk axiom □(□(A → □A) → A) → A.'
	},
	{
		from: 'prov:GL',
		to: 'prov:GLPlusBoxBot1',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GL ⪱ GL + □⊥.'
	},
	{
		from: 'prov:GL',
		to: 'prov:GLAlpha0',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GL ⪱ GLα {0}.'
	},
	{
		from: 'prov:GLAlpha0',
		to: 'prov:A',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GLα {0} ⪱ A.'
	},
	{
		from: 'prov:A',
		to: 'prov:D',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Proven in Foundation/ProvabilityLogic/A/Basic.lean: A ⪱ D.'
	},
	{
		from: 'prov:D',
		to: 'prov:S',
		type: 'ssub',
		source: 'foundation-provability',
		note: 'Proven in Foundation/ProvabilityLogic/D/Basic.lean: D ⪱ S.'
	},
	{
		from: 'ipc',
		to: 'prov:Grz',
		type: 'translation',
		source: 'foundation-provability',
		label: 'GMT □ embedding',
		note: 'Gödel–McKinsey–Tarski translation embeds IPC faithfully into S4 and Grz.'
	},

	// Cross-links between FOL / Provability / Bounded & Real Arithmetic / Program logics
	{
		from: 'fol-classical',
		to: 'arith:𝗘𝗤 ℒₒᵣ',
		type: 'translation',
		source: 'cross-library',
		label: 'FOL theory over ℒₒᵣ',
		note: 'First-order arithmetic theories are formulated inside classical FOL over signature ℒₒᵣ.'
	},
	{
		from: 'bounded-arith-vpv',
		to: 'arith:𝗜𝚺₀ ∪ 𝝮₁',
		type: 'translation',
		source: 'cross-library',
		label: 'two-sorted ↔ single-sorted',
		note: 'Cook–Nguyen two-sorted VPV (P-time) corresponds to single-sorted bounded arithmetic S₂¹ / IΣ₀+Ω₁.'
	},
	{
		from: 'bounded-arith-vpv',
		to: 'sol',
		type: 'ssub',
		source: 'cross-library',
		note: 'Two-sorted bounded arithmetic VPV is a weak fragment of second-order arithmetic.'
	},
	{
		from: 'fol-classical',
		to: 'real-arithmetic',
		type: 'translation',
		source: 'cross-library',
		label: 'FOL theory of ℝ',
		note: 'RealArithmetic is first-order/existential logic over (ℝ, +, ·, <) (decidable by Tarski–Seidenberg).'
	},
	{
		from: 'fol-classical',
		to: 'hoare-wp',
		type: 'translation',
		source: 'cross-library',
		label: 'assertion language',
		note: 'Hoare & WP calculi verify state transitions using FOL/HOL state predicates.'
	},
	{
		from: 'hol',
		to: 'hoare-wp',
		type: 'translation',
		source: 'cross-library',
		label: 'shallow assertions',
		note: 'Lean shallow-embedded WP/Hoare rules quantify over higher-order state predicates.'
	},
	{
		from: 'prov:GL',
		to: 'arith:𝗣𝗔',
		type: 'translation',
		source: 'foundation-provability',
		label: 'Solovay: PL(PA) ≊ GL',
		note: 'Solovay arithmetical completeness: □ interpreted as PA-provability.'
	},
	{
		from: 'prov:S',
		to: 'arith:𝗧𝗔',
		type: 'translation',
		source: 'foundation-provability',
		label: 'Solovay: PL(PA, TA) ≊ S',
		note: 'Provability logic of PA relative to True Arithmetic TA is S.'
	},
	{
		from: 'prov:GLAlpha0',
		to: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔',
		type: 'translation',
		source: 'foundation-provability',
		label: 'PL(PA, PA+Con)',
		note: 'Proven in Foundation/ProvabilityLogic/Example.lean.'
	},
	{
		from: 'prov:GLPlusBoxBot1',
		to: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔',
		type: 'translation',
		source: 'foundation-provability',
		label: 'PL(PA+¬Con)',
		note: 'Proven in Foundation/ProvabilityLogic/Example.lean.'
	}
];

function arithNodeId(rawKey: string): string {
	return `arith:${rawKey}`;
}

function validateZooGraph(
	nodes: LogicZooNode[],
	edges: LogicZooEdge[],
	info: LogicInfoPayload
): void {
	const nodeIds = new Set(nodes.map((n) => n.id));
	const coveredInfoIds = new Set(
		nodes.map((n) => n.logicInfoId).filter((id): id is string => Boolean(id))
	);
	for (const logic of info.logics) {
		if (!coveredInfoIds.has(logic.id)) {
			throw new Error(`Zoo graph is missing logic from info metadata: ${logic.id}`);
		}
	}

	const seenEdges = new Set<string>();
	for (const edge of edges) {
		if (!nodeIds.has(edge.from)) throw new Error(`Zoo edge ${edge.id} unknown from=${edge.from}`);
		if (!nodeIds.has(edge.to)) throw new Error(`Zoo edge ${edge.id} unknown to=${edge.to}`);
		if (edge.from === edge.to) throw new Error(`Zoo edge ${edge.id} is a self-loop`);
		const sig = `${edge.type}:${edge.from}->${edge.to}`;
		if (seenEdges.has(sig)) throw new Error(`Duplicate Zoo edge: ${sig}`);
		seenEdges.add(sig);
	}

	// Build equivalence classes (Union-Find) from 'eq' edges
	const parent = new Map<string, string>();
	for (const id of nodeIds) parent.set(id, id);
	const find = (x: string): string => {
		let cur = x;
		while (parent.get(cur) !== cur) cur = parent.get(cur)!;
		let walk = x;
		while (walk !== cur) {
			const next = parent.get(walk)!;
			parent.set(walk, cur);
			walk = next;
		}
		return cur;
	};
	for (const edge of edges) {
		if (edge.type !== 'eq') continue;
		const ra = find(edge.from);
		const rb = find(edge.to);
		if (ra !== rb) parent.set(rb, ra);
	}

	// Check DAG acyclicity on contracted sub/ssub edges
	const adj = new Map<string, Set<string>>();
	for (const edge of edges) {
		if (edge.type !== 'sub' && edge.type !== 'ssub') continue;
		const cf = find(edge.from);
		const ct = find(edge.to);
		if (cf === ct) {
			throw new Error(
				`Zoo edge ${edge.id} (${edge.type}) connects equivalent nodes in the same eq-class: ${edge.from} -> ${edge.to}`
			);
		}
		let list = adj.get(cf);
		if (!list) {
			list = new Set();
			adj.set(cf, list);
		}
		list.add(ct);
	}

	const state = new Map<string, 0 | 1 | 2>();
	const dfs = (u: string): void => {
		state.set(u, 1);
		for (const v of adj.get(u) ?? []) {
			const st = state.get(v) ?? 0;
			if (st === 1) throw new Error(`Cycle detected in Zoo strength DAG involving class ${v}`);
			if (st === 0) dfs(v);
		}
		state.set(u, 2);
	};
	for (const id of nodeIds) {
		const rep = find(id);
		if ((state.get(rep) ?? 0) === 0) dfs(rep);
	}
}

export function buildLogicZooPayload(
	rawArithmeticEdges: LogicZooRawEdge[],
	info: LogicInfoPayload,
	arithmeticZooSource: string
): LogicZooPayload {
	const infoMap = new Map(info.logics.map((l) => [l.id, l]));
	const reposOf = (logicInfoId: string): RepoId[] => {
		const entry = infoMap.get(logicInfoId);
		if (!entry) throw new Error(`Unknown logicInfoId in Zoo builder: ${logicInfoId}`);
		return REPO_IDS.filter((r) => entry.repos[r]?.present);
	};

	const omittedSet = new Set(OMITTED_ARITHMETIC_KEYS);
	const filteredArith = rawArithmeticEdges.filter(
		(e) => !omittedSet.has(e.from) && !omittedSet.has(e.to)
	);

	const arithKeys = new Set<string>();
	for (const e of filteredArith) {
		arithKeys.add(e.from);
		arithKeys.add(e.to);
	}

	const nodes: LogicZooNode[] = [];
	for (const rawKey of arithKeys) {
		const meta = ARITHMETIC_META[rawKey];
		if (!meta) {
			throw new Error(`Missing ARITHMETIC_META entry for arithmetic.json key: ${rawKey}`);
		}
		nodes.push({
			id: arithNodeId(rawKey),
			rawKey,
			label: meta.label,
			subtitle: meta.subtitle,
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			repos: reposOf(meta.logicInfoId),
			logicInfoId: meta.logicInfoId,
			sourceNote: 'Foundation/Zoo/arithmetic.json',
			goedelIncompleteness: meta.goedelIncompleteness
		});
	}

	for (const spec of NON_ARITHMETIC_NODES) {
		nodes.push({
			id: spec.id,
			label: spec.label,
			subtitle: spec.subtitle,
			family: spec.family,
			cluster: spec.cluster,
			repos: reposOf(spec.logicInfoId),
			logicInfoId: spec.logicInfoId,
			sourceNote: spec.sourceNote,
			goedelIncompleteness: spec.goedelIncompleteness
		});
	}

	const edges: LogicZooEdge[] = [];
	filteredArith.forEach((e, idx) => {
		edges.push({
			id: `arith-${idx}`,
			from: arithNodeId(e.from),
			to: arithNodeId(e.to),
			type: e.type,
			source: 'arithmetic.json',
			note: `Foundation/Zoo/arithmetic.json (${e.from} ${e.type} ${e.to})`
		});
	});

	MANUAL_EDGES.forEach((e, idx) => {
		edges.push({
			id: `zoo-${idx}`,
			from: e.from,
			to: e.to,
			type: e.type,
			source: e.source,
			label: e.label,
			note: e.note
		});
	});

	validateZooGraph(nodes, edges, info);

	return {
		schemaVersion: 1,
		generatedAt: new Date().toISOString(),
		arithmeticZooSource,
		omittedArithmeticKeys: OMITTED_ARITHMETIC_KEYS,
		arithmeticRawEdges: rawArithmeticEdges,
		nodes,
		edges
	};
}
