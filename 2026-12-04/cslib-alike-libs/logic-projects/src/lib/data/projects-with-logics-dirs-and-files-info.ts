import type { LogicInfoPayload } from './types';

export default {
	schemaVersion: 1,
	updatedAt: '2026-12-20T09:07:34.088Z',
	categories: [
		{
			id: 'propositional',
			label: 'Propositional & Proof Complexity',
			description:
				'Classical, intuitionistic, minimal, QBF, and propositional proof complexity calculi.'
		},
		{
			id: 'linear',
			label: 'Linear & Substructural',
			description:
				'Resource-sensitive logics (CLL, MLL, MELL, ILL) and phase/denotational semantics.'
		},
		{
			id: 'first-second-order',
			label: 'First-Order & Second-Order',
			description:
				'Classical/intuitionistic FOL, finite-model theory, fixed-point extensions, SOL, and MSO/S2S.'
		},
		{
			id: 'modal-provability',
			label: 'Modal, Provability & Description',
			description:
				'Multimodal K_m, the 15-system modal cube, Gödel–Löb provability logics, and ALC.'
		},
		{
			id: 'temporal-process',
			label: 'Temporal & Process',
			description:
				'Hennessy–Milner logic, bidirectional BTL, linear-time LTL, and pedagogical temporal examples.'
		},
		{
			id: 'many-valued',
			label: 'Many-Valued & Paraconsistent',
			description:
				'Strong Kleene K3, Logic of Paradox (LP), Belnap–Dunn 4-valued, and infinite-valued lattices.'
		},
		{
			id: 'program-arithmetic',
			label: 'Program & Arithmetic Logics',
			description:
				'Hoare / weakest-precondition program logics and bounded/real arithmetic logical fragments.'
		}
	],
	logics: [
		{
			id: 'cpc',
			shortName: 'CPC / CL',
			fullName: 'Classical Propositional Logic',
			family: 'propositional',
			description:
				'Two-valued propositional logic with excluded middle / double-negation elimination.',
			differences:
				'Foundation separates Minimal/Int/Cl via Entailment classes and adds Hilbert, LK, and Tait systems; cslib obtains CL by adding classical axioms to intuitionistic ND; cslib-frontier focuses on Boolean/Heyting semantics and SAT/CNF/DNF; CSwL is pedagogical.',
			repos: {
				CSwL: {
					present: true,
					dirs: ['CSwL/Logic'],
					status: 'pedagogical',
					note: 'Educational Portuguese Verso chapter',
					grammars: [
						{
							label: 'PL Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CSwL/Logic/PL.lean',
							line: 53,
							gist: 'Pedagogical propositional formula syntax & truth-table evaluation'
						},
						{
							label: 'Proof Rules',
							symbol: 'double',
							kind: 'def',
							file: 'CSwL/Logic/Proof.lean',
							line: 56,
							gist: 'Introductory propositional derivation exercises & rules'
						}
					]
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/Propositional'],
					status: 'complete',
					grammars: [
						{
							label: 'Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/Propositional/Formula/Basic.lean',
							line: 13,
							gist: 'Propositional syntax parameterized by atom type'
						},
						{
							label: 'Cl Entailment',
							symbol: 'DNE',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Entailment/Cl.lean',
							line: 11,
							gist: 'Classical axioms (DNE, LEM, Peirce) extending Intuitionistic entailment'
						},
						{
							label: 'Hilbert Proof',
							symbol: 'Hilbert.Proof',
							kind: 'inductive',
							file: 'Foundation/Propositional/Hilbert/Basic.lean',
							line: 35,
							gist: 'Axiomatic Hilbert calculus instantiated for Min, Int, and Cl'
						},
						{
							label: 'LK Sequent',
							symbol: 'LK.Derivation',
							kind: 'inductive',
							file: 'Foundation/Propositional/LK/Basic.lean',
							line: 12,
							gist: 'One-sided classical propositional sequent calculus'
						},
						{
							label: 'Tait Calculus',
							symbol: 'consistentTheory',
							kind: 'def',
							file: 'Foundation/Propositional/Boolean/Tait.lean',
							line: 64,
							gist: 'Tait-style classical calculus & completeness'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/Propositional'],
					status: 'complete',
					note: 'Via classical axioms over intuitionistic ND',
					grammars: [
						{
							label: 'Proposition',
							symbol: 'Proposition',
							kind: 'inductive',
							file: 'Cslib/Logics/Propositional/Defs.lean',
							line: 43,
							gist: 'Propositional syntax (atom, falsum, and, or, imp)'
						},
						{
							label: 'ND Derivation',
							symbol: 'Derivation',
							kind: 'inductive',
							file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
							line: 93,
							gist: 'Natural deduction trees parameterized by an axiom set (supports classical)'
						}
					]
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/Propositional'],
					status: 'complete',
					grammars: [
						{
							label: 'eval',
							symbol: 'eval',
							kind: 'def',
							file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
							line: 47,
							gist: 'Algebraic evaluation over Heyting/Boolean algebras'
						},
						{
							label: 'CNF',
							symbol: 'CNF',
							kind: 'abbrev',
							file: 'CslibFrontier/Logics/Propositional/CNF.lean',
							line: 67,
							gist: 'Clause / CNF representation & SAT evaluation'
						},
						{
							label: 'DNF',
							symbol: 'DNF',
							kind: 'abbrev',
							file: 'CslibFrontier/Logics/Propositional/DNF.lean',
							line: 50,
							gist: 'Disjunctive normal form terms & negation'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/Propositional'],
					status: 'complete',
					grammars: [
						{
							label: 'Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/Propositional/Formula/Basic.lean',
							line: 13,
							gist: 'Propositional syntax parameterized by atom type'
						},
						{
							label: 'Cl Entailment',
							symbol: 'DNE',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Entailment/Cl.lean',
							line: 11,
							gist: 'Classical axioms (DNE, LEM, Peirce) extending Intuitionistic entailment'
						},
						{
							label: 'Hilbert Proof',
							symbol: 'Hilbert.Proof',
							kind: 'inductive',
							file: 'Foundation/Propositional/Hilbert/Basic.lean',
							line: 35,
							gist: 'Axiomatic Hilbert calculus instantiated for Min, Int, and Cl'
						},
						{
							label: 'Tait Calculus',
							symbol: 'consistentTheory',
							kind: 'def',
							file: 'Foundation/Propositional/Boolean/Tait.lean',
							line: 64,
							gist: 'Tait-style classical calculus & completeness'
						}
					]
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'CL.Formula and sequent calculus CL.LK.',
					grammars: [
						{
							label: 'CL.Formula',
							symbol: 'CL.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 40,
							gist: 'Classical propositional formulas'
						},
						{
							label: 'CL.LK',
							symbol: 'LK',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 57,
							gist: 'Classical sequent calculus LK'
						}
					]
				}
			}
		},
		{
			id: 'ipc',
			shortName: 'IPC / IL',
			fullName: 'Intuitionistic Propositional Logic',
			family: 'propositional',
			description:
				'Constructive propositional logic with ex falso quodlibet (⊥ → A), without double-negation elimination.',
			differences:
				"Foundation formalizes Entailment.Int, Hilbert, Heyting semantics, and Dialectica; cslib provides intuitionistic ND; cslib-frontier proves Heyting completeness, Glivenko's theorem, Kripke FMP, and Modal S4 embedding.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: [
						'Foundation/Propositional/Entailment',
						'Foundation/Propositional/Heyting',
						'Foundation/Propositional/Dialectica'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Int Entailment',
							symbol: 'Int',
							kind: 'class',
							file: 'Foundation/Propositional/Entailment/Int.lean',
							line: 64,
							gist: 'Minimal logic + EFQ axiom class'
						},
						{
							label: 'Heyting Model',
							symbol: 'Heyting.Model',
							kind: 'structure',
							file: 'Foundation/Propositional/Heyting/Semantics.lean',
							line: 43,
							gist: 'Algebraic Heyting semantics & Lindenbaum completeness'
						},
						{
							label: 'Dialectica',
							symbol: 'Realizable',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Dialectica/Basic.lean',
							line: 40,
							gist: "Gödel's Dialectica functional interpretation"
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/Propositional'],
					status: 'complete',
					grammars: [
						{
							label: 'IPL',
							symbol: 'IPL',
							kind: 'abbrev',
							file: 'Cslib/Logics/Propositional/Defs.lean',
							line: 91,
							gist: 'Intuitionistic propositional logic inference-system predicate'
						},
						{
							label: 'ND Derivation',
							symbol: 'Derivation',
							kind: 'inductive',
							file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
							line: 93,
							gist: 'Proof-relevant natural deduction trees for intuitionistic logic'
						}
					]
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Foundations/Logic', 'CslibFrontier/Logics/Propositional'],
					status: 'complete',
					grammars: [
						{
							label: 'IPCProvable',
							symbol: 'IPCProvable',
							kind: 'inductive',
							file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
							line: 188,
							gist: 'Constructive IPC calculus, Heyting completeness, Glivenko, Kripke FMP'
						},
						{
							label: 'Heyting eval',
							symbol: 'eval',
							kind: 'def',
							file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
							line: 47,
							gist: 'Evaluation in arbitrary Heyting algebras'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: [
						'Foundation/Propositional/Entailment',
						'Foundation/Propositional/Heyting',
						'Foundation/Propositional/Dialectica'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Int Entailment',
							symbol: 'Int',
							kind: 'class',
							file: 'Foundation/Propositional/Entailment/Int.lean',
							line: 71,
							gist: 'Minimal logic + EFQ axiom class'
						},
						{
							label: 'Heyting Model',
							symbol: 'Heyting.Model',
							kind: 'structure',
							file: 'Foundation/Propositional/Heyting/Semantics.lean',
							line: 43,
							gist: 'Algebraic Heyting semantics & Lindenbaum completeness'
						},
						{
							label: 'Dialectica',
							symbol: 'Realizable',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Dialectica/Basic.lean',
							line: 38,
							gist: "Gödel's Dialectica functional interpretation"
						}
					]
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'IL.Formula and sequent calculi IL.LJ / IL.LJm.',
					grammars: [
						{
							label: 'IL.Formula',
							symbol: 'IL.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 59,
							gist: 'Intuitionistic propositional formulas'
						},
						{
							label: 'IL.LJ',
							symbol: 'LJ',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 92,
							gist: 'Intuitionistic sequent calculus LJ'
						}
					]
				}
			}
		},
		{
			id: 'mpc',
			shortName: 'MPC / ML',
			fullName: 'Minimal Propositional Logic',
			family: 'propositional',
			description: 'Weakest constructive propositional core lacking ex falso quodlibet (⊥ → A).',
			differences: 'Explicitly isolated only in Foundation via Entailment.Minimal.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/Propositional/Entailment'],
					status: 'complete',
					grammars: [
						{
							label: 'Minimal Axioms',
							symbol: 'NegEquiv',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Entailment/Minimal.lean',
							line: 13,
							gist: 'Minimal propositional entailment axioms without EFQ'
						},
						{
							label: 'Hilbert.Min',
							symbol: 'Hilbert',
							kind: 'structure',
							file: 'Foundation/Propositional/Hilbert/Basic.lean',
							line: 13,
							gist: 'Hilbert system instantiated for minimal logic'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/Propositional/Entailment'],
					status: 'complete',
					grammars: [
						{
							label: 'Minimal Axioms',
							symbol: 'NegEquiv',
							kind: 'abbrev',
							file: 'Foundation/Propositional/Entailment/Minimal.lean',
							line: 14,
							gist: 'Minimal propositional entailment axioms without EFQ'
						},
						{
							label: 'Hilbert.Min',
							symbol: 'Hilbert',
							kind: 'structure',
							file: 'Foundation/Propositional/Hilbert/Basic.lean',
							line: 13,
							gist: 'Hilbert system instantiated for minimal logic'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'prop-proof-complexity',
			shortName: 'Proof Complexity',
			fullName: 'Propositional Proof Complexity Calculi',
			family: 'propositional',
			description:
				'Resolution, Frege, Extended Frege, Cutting Planes, Stabbing Planes, Polynomial Calculus, Nullstellensatz, IPS, and Sum-of-Squares.',
			differences:
				'Unique to cslib-frontier; built for proof-size/degree/space lower and upper bounds rather than general logical metatheory.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: [
						'CslibFrontier/Logics/Propositional/Resolution',
						'CslibFrontier/Logics/Propositional/Frege',
						'CslibFrontier/Logics/Propositional/ExtendedFrege',
						'CslibFrontier/Logics/Propositional/CuttingPlanes',
						'CslibFrontier/Logics/Propositional/StabbingPlanes',
						'CslibFrontier/Logics/Propositional/Algebraic',
						'CslibFrontier/Logics/Propositional/PseudoBoolean'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Resolution',
							symbol: 'CNF.Derives',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/Resolution.lean',
							line: 162,
							gist: 'Resolution refutation/derivation over clauses'
						},
						{
							label: 'Frege',
							symbol: 'IsAxiom',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/Frege.lean',
							line: 101,
							gist: 'Frege Hilbert-style propositional proof system'
						},
						{
							label: 'Extended Frege',
							symbol: 'IsProof',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/ExtendedFrege.lean',
							line: 95,
							gist: 'Extended Frege with Tseitin extension variables'
						},
						{
							label: 'Cutting Planes',
							symbol: 'Ineq',
							kind: 'structure',
							file: 'CslibFrontier/Logics/Propositional/CuttingPlanes.lean',
							line: 104,
							gist: 'Integer linear inequality calculus (addition & Chvátal division)'
						},
						{
							label: 'Stabbing Planes',
							symbol: 'Tree',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/StabbingPlanes.lean',
							line: 136,
							gist: 'Semantic/Farkas branching proof trees'
						},
						{
							label: 'Polynomial Calculus',
							symbol: 'IsProof',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/Algebraic/PolynomialCalculus/Proof.lean',
							line: 102,
							gist: 'Algebraic PC/PCR derivations over polynomial ideals'
						},
						{
							label: 'Nullstellensatz',
							symbol: 'IsProof',
							kind: 'def',
							file: 'CslibFrontier/Logics/Propositional/Algebraic/Nullstellensatz/Proof.lean',
							line: 200,
							gist: 'Nullstellensatz algebraic certificates'
						},
						{
							label: 'Sum of Squares',
							symbol: 'Refutation',
							kind: 'structure',
							file: 'CslibFrontier/Logics/Propositional/Algebraic/SumOfSquares/Basic.lean',
							line: 93,
							gist: 'SOS / Positivstellensatz refutations & pseudo-expectations'
						},
						{
							label: 'IPS',
							symbol: 'IsLinearProof',
							kind: 'def',
							file: 'CslibFrontier/Logics/Propositional/Algebraic/IPS/PolynomialCalculus.lean',
							line: 234,
							gist: 'Ideal Proof System (algebraic circuit proofs)'
						},
						{
							label: 'Pseudo-Boolean',
							symbol: 'PBConstr.termIneq',
							kind: 'def',
							file: 'CslibFrontier/Logics/Propositional/PseudoBoolean/CuttingPlanes.lean',
							line: 128,
							gist: 'Pseudo-Boolean constraint & VeriPB-style reasoning'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'qbf',
			shortName: 'QBF',
			fullName: 'Quantified Boolean Formulas',
			family: 'propositional',
			description: 'Propositional logic extended with ∀ / ∃ quantification over Boolean variables.',
			differences:
				'Formalized only in cslib-frontier (QBF syntax, evaluation, and TQBF/Q-Resolution connections).',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/Propositional/QBF'],
					status: 'complete',
					grammars: [
						{
							label: 'QBF',
							symbol: 'QBF',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Propositional/QBF.lean',
							line: 76,
							gist: 'Quantified Boolean formula AST & Boolean semantics'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'cll',
			shortName: 'CLL',
			fullName: 'Classical Linear Logic',
			family: 'linear',
			description:
				'Full propositional classical linear logic with multiplicatives (⊗, ⅋), additives (&, ⊕), exponentials (!, ?), units, and De Morgan duality.',
			differences:
				"Currently exists only in cslib (propositional sequent calculus + phase semantics; CutElimination.lean still has TODOs on main). Foundation's first-order LL, GoI, and coherence spaces were removed in PR #855.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					status: 'removed',
					note: 'Removed in PR #855 (July 2026): first-order LL, GoI, coherence spaces',
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/LinearLogic/CLL'],
					status: 'partial',
					note: 'CutElimination.lean has TODOs; FOL quantifiers are TODO',
					grammars: [
						{
							label: 'CLL Proposition',
							symbol: 'Proposition',
							kind: 'inductive',
							file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
							line: 29,
							gist: 'Propositional CLL syntax (⊗, ⅋, &, ⊕, !, ?, 1, 0, ⊤, ⊥, duals)'
						},
						{
							label: 'Sequent',
							symbol: 'Sequent',
							kind: 'abbrev',
							file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
							line: 169,
							gist: 'One-sided multiset/list sequents & proof-relevant derivations'
						},
						{
							label: 'PhaseSpace',
							symbol: 'PhaseSpace',
							kind: 'class',
							file: 'Cslib/Logics/LinearLogic/CLL/PhaseSemantics/Basic.lean',
							line: 69,
							gist: 'Phase space monoid semantics & biorthogonal facts'
						},
						{
							label: 'CutFreeProof',
							symbol: 'CutFreeProof',
							kind: 'abbrev',
							file: 'Cslib/Logics/LinearLogic/CLL/CutElimination.lean',
							line: 20,
							gist: 'Cut-free proof subtype (cut_elim theorem is TODO on main)',
							status: 'todo'
						}
					]
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/LinearLogic/LL/FirstOrder'],
					status: 'complete',
					note: 'First-order classical linear logic (removed in PR #855).',
					grammars: [
						{
							label: 'LL.FirstOrder.Formula',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/LinearLogic/LL/FirstOrder/Formula.lean',
							line: 16,
							gist: 'First-order linear logic formulas'
						},
						{
							label: 'LL.FirstOrder.Calculus',
							symbol: 'Sequent',
							kind: 'abbrev',
							file: 'Foundation/LinearLogic/LL/FirstOrder/Calculus.lean',
							line: 14,
							gist: 'First-order linear logic sequent calculus'
						}
					]
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'CLL.Formula and polarized sequent calculus CLL.LLK.',
					grammars: [
						{
							label: 'CLL.Formula',
							symbol: 'CLL.Formula',
							kind: 'abbrev',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 144,
							gist: 'Classical linear logic formulas with polarities'
						},
						{
							label: 'CLL.LLK',
							symbol: 'LLK',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 235,
							gist: 'Classical linear sequent calculus LLK'
						}
					]
				}
			}
		},
		{
			id: 'mll',
			shortName: 'MLL',
			fullName: 'Multiplicative Linear Logic',
			family: 'linear',
			description: 'Multiplicative fragment (⊗, ⅋, 1, ⊥) of classical linear logic.',
			differences:
				"Implemented in cslib as a tagged Subtype fragment of CLL proofs (including units 1 and ⊥, unlike Foundation's removed unit-free MLL).",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					status: 'removed',
					note: 'Unit-free MLL & GoI removed in PR #855',
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/LinearLogic/CLL'],
					status: 'complete',
					grammars: [
						{
							label: 'Proposition.IsMLL',
							symbol: 'Proposition.IsMLL',
							kind: 'def',
							file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
							line: 37,
							gist: 'Predicate restricting CLL formulas to multiplicatives & units'
						},
						{
							label: 'Proof.IsMLL',
							symbol: 'Proof.IsMLL',
							kind: 'def',
							file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
							line: 100,
							gist: 'Bundled MLL proof subtype over CLL derivations'
						}
					]
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/LinearLogic/MLL'],
					status: 'complete',
					note: 'Multiplicative linear logic and Geometry of Interaction (removed in PR #855).',
					grammars: [
						{
							label: 'MLL.Propositional',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/LinearLogic/MLL/Propositional.lean',
							line: 14,
							gist: 'Propositional MLL formulas and calculus'
						},
						{
							label: 'MLL.GoI',
							symbol: 'Project',
							kind: 'structure',
							file: 'Foundation/LinearLogic/MLL/GoI.lean',
							line: 24,
							gist: 'Geometry of Interaction for MLL'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'mell',
			shortName: 'MELL',
			fullName: 'Multiplicative Exponential Linear Logic',
			family: 'linear',
			description: 'Multiplicatives (⊗, ⅋) plus exponentials (!, ?) without additives.',
			differences:
				"Not a separate directory in cslib, but its connectives and rules are subsumed inside CLL/Basic.lean. Foundation's standalone MELL file was removed in PR #855.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					status: 'removed',
					note: 'Removed in PR #855',
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/LinearLogic/CLL'],
					status: 'partial',
					note: 'Subsumed inside CLL (no dedicated MELL fragment predicate)',
					grammars: [
						{
							label: 'CLL Proposition (!, ?, ⊗, ⅋)',
							symbol: 'Proposition',
							kind: 'inductive',
							file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
							line: 29,
							gist: 'Multiplicatives & exponentials included directly in CLL'
						}
					]
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/LinearLogic/MELL'],
					status: 'complete',
					note: 'Multiplicative exponential linear logic (removed in PR #855).',
					grammars: [
						{
							label: 'MELL.Propositional',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/LinearLogic/MELL/Propositional.lean',
							line: 14,
							gist: 'Propositional MELL formulas and calculus'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'ill',
			shortName: 'ILL / Substructural',
			fullName: 'Intuitionistic Linear / Affine / Relevance Logic',
			family: 'linear',
			description:
				'Two-sided intuitionistic linear logic (with linear implication ⊸) or affine/relevance logics.',
			differences:
				'Confirmed absent across all 6 repositories (Cslib/Foundations/Logic/Operators.lean only declares abstract typeclasses).',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					note: 'Operators.lean has generic operator classes only; no ILL calculus',
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'ILL.Formula and sequent calculus ILL.LLJ.',
					grammars: [
						{
							label: 'ILL.Formula',
							symbol: 'ILL.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 79,
							gist: 'Intuitionistic linear logic formulas'
						},
						{
							label: 'ILL.LLJ',
							symbol: 'LLJ',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 131,
							gist: 'Intuitionistic linear sequent calculus LLJ'
						}
					]
				}
			}
		},
		{
			id: 'fol-classical',
			shortName: 'FOL (Classical)',
			fullName: 'Classical First-Order Logic',
			family: 'first-second-order',
			description:
				'Predicate logic with ∀/∃ over individuals, relational/functional signatures, and Tarski/Kripke semantics.',
			differences:
				'Foundation develops proof theory (LK, Hauptsatz, completeness, arithmetic & ZF theories); cslib-frontier focuses on finite-model theory (EF games, Gaifman/Hanf locality, Trakhtenbrot, 0-1 laws); CSwL is pedagogical.',
			repos: {
				CSwL: {
					present: true,
					dirs: ['CSwL/Logic', 'CSwL'],
					status: 'pedagogical',
					grammars: [
						{
							label: 'FOL Vars',
							symbol: 'Variable',
							kind: 'structure',
							file: 'CSwL/Logic/FOL.lean',
							line: 45,
							gist: 'Pedagogical first-order syntax & quantifiers'
						},
						{
							label: 'Model Checking',
							symbol: 'DET',
							kind: 'inductive',
							file: 'CSwL/ModelChecking.lean',
							line: 101,
							gist: 'Controlled natural-language grammar compiled to FOL model checking'
						}
					]
				},
				Foundation: {
					present: true,
					dirs: [
						'Foundation/FirstOrder/Syntax',
						'Foundation/FirstOrder/LK',
						'Foundation/FirstOrder/Tarski',
						'Foundation/FirstOrder/Kripke'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Semiformula',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/FirstOrder/Syntax/Classical/Formula.lean',
							line: 28,
							gist: 'Locally-nameless bounded first-order classical formula syntax'
						},
						{
							label: 'LK.Derivation',
							symbol: 'LK.Derivation',
							kind: 'inductive',
							file: 'Foundation/FirstOrder/LK/Basic.lean',
							line: 60,
							gist: 'Classical FOL sequent calculus with Hauptsatz & completeness'
						},
						{
							label: 'Tarski.Model',
							symbol: 'Model',
							kind: 'structure',
							file: 'Foundation/FirstOrder/Tarski/Model.lean',
							line: 15,
							gist: 'First-order model-theoretic structures & satisfaction'
						},
						{
							label: 'Kripke Forcing',
							symbol: 'WeaklyForces',
							kind: 'def',
							file: 'Foundation/FirstOrder/Kripke/Classical.lean',
							line: 21,
							gist: 'Classical Kripke / forcing semantics'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/FirstOrder'],
					status: 'complete',
					grammars: [
						{
							label: 'FOL Combinators',
							symbol: 'atVar',
							kind: 'def',
							file: 'CslibFrontier/Logics/FirstOrder/Basic.lean',
							line: 93,
							gist: 'First-order formula combinators over Mathlib FirstOrder.Language'
						},
						{
							label: 'EF Game',
							symbol: 'PartialIso',
							kind: 'structure',
							file: 'CslibFrontier/Logics/FirstOrder/EhrenfeuchtFraisse/Basic.lean',
							line: 87,
							gist: 'Ehrenfeucht–Fraïssé back-and-forth games & partial isomorphisms'
						},
						{
							label: 'Gaifman Locality',
							symbol: 'gaifmanGraph',
							kind: 'def',
							file: 'CslibFrontier/Logics/FirstOrder/Locality/Gaifman.lean',
							line: 83,
							gist: 'Gaifman graph & local neighborhood isomorphism theorem'
						},
						{
							label: 'Trakhtenbrot',
							symbol: 'singleRel',
							kind: 'def',
							file: 'CslibFrontier/Logics/FirstOrder/Trakhtenbrot/Sentence.lean',
							line: 107,
							gist: "Undecidability of finite satisfiability (Trakhtenbrot's theorem)"
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: [
						'Foundation/FirstOrder/Syntax',
						'Foundation/FirstOrder/LK',
						'Foundation/FirstOrder/Tarski',
						'Foundation/FirstOrder/Kripke'
					],
					status: 'complete',
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'ifol',
			shortName: 'IFOL / LJ',
			fullName: 'Intuitionistic First-Order Logic',
			family: 'first-second-order',
			description:
				'Constructive first-order sequent calculus (LJ), Gödel–Gentzen translation, and Kripke semantics.',
			differences: 'Implemented exclusively in Foundation.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: [
						'Foundation/FirstOrder/LJ',
						'Foundation/FirstOrder/Syntax/Intuitionistic',
						'Foundation/FirstOrder/Kripke'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Int Semiformula',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/FirstOrder/Syntax/Intuitionistic/Formula.lean',
							line: 20,
							gist: 'Intuitionistic FOL formula syntax (→, ∧, ∨, ⊥, ∀, ∃)'
						},
						{
							label: 'LJ.Derivation',
							symbol: 'Derivation',
							kind: 'inductive',
							file: 'Foundation/FirstOrder/LJ/Basic.lean',
							line: 46,
							gist: 'Intuitionistic first-order sequent calculus LJ'
						},
						{
							label: 'Kripke.Mod',
							symbol: 'Kripke.Mod',
							kind: 'structure',
							file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
							line: 295,
							gist: 'Intuitionistic first-order Kripke models & monotonicity'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: [
						'Foundation/FirstOrder/LJ',
						'Foundation/FirstOrder/Syntax/Intuitionistic',
						'Foundation/FirstOrder/Kripke'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Kripke.Mod',
							symbol: 'Kripke.Mod',
							kind: 'structure',
							file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
							line: 295,
							gist: 'Intuitionistic first-order Kripke models & monotonicity'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'fo-lfp-k',
			shortName: 'FO(LFP/TC/k)',
			fullName: 'First-Order + Fixed Points / Transitive Closure / Finite-Variable',
			family: 'first-second-order',
			description:
				'Extensions of FOL with least/inflationary/partial fixed points, transitive closure, and k-variable counting fragments.',
			differences:
				'Unique to cslib-frontier for descriptive complexity (Immerman–Vardi, Abiteboul–Vianu, Weisfeiler–Leman).',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: [
						'CslibFrontier/Logics/FirstOrder/Operator',
						'CslibFrontier/Logics/FirstOrder/FiniteVariable'
					],
					status: 'complete',
					grammars: [
						{
							label: 'FO(LFP)',
							symbol: 'Formula',
							kind: 'abbrev',
							file: 'CslibFrontier/Logics/FirstOrder/Operator/LeastFixedPoint.lean',
							line: 72,
							gist: 'Positive least fixed-point operator extension FO(LFP)'
						},
						{
							label: 'FO(TC)',
							symbol: 'shape',
							kind: 'def',
							file: 'CslibFrontier/Logics/FirstOrder/Operator/TransitiveClosure.lean',
							line: 86,
							gist: 'Transitive closure operator extension FO(TC)'
						},
						{
							label: 'FO^k / C^k',
							symbol: 'GenFormula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/FirstOrder/FiniteVariable/Basic.lean',
							line: 97,
							gist: 'Generalized finite-variable & counting quantifier formulas'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'sol',
			shortName: 'SOL',
			fullName: 'Second-Order Logic',
			family: 'first-second-order',
			description:
				'Full relational second-order logic quantifying over n-ary predicates/relations.',
			differences:
				'Foundation provides second-order LK sequent calculus, restricted comprehension, and ACA0/Z2; cslib-frontier provides finite-structure SO, existential SO (Fagin), Horn, and Krom fragments.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/SecondOrder'],
					status: 'complete',
					grammars: [
						{
							label: 'SO Semiformula',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/SecondOrder/Syntax/Formula.lean',
							line: 16,
							gist: 'Second-order formula syntax with predicate variables'
						},
						{
							label: 'SO LK.Derivation',
							symbol: 'LK.Derivation',
							kind: 'inductive',
							file: 'Foundation/SecondOrder/LK/Basic.lean',
							line: 53,
							gist: 'Second-order classical sequent calculus'
						},
						{
							label: 'Tarski.Struc',
							symbol: 'Tarski.Struc',
							kind: 'structure',
							file: 'Foundation/SecondOrder/Tarski/Basic.lean',
							line: 24,
							gist: 'Second-order Tarski semantics'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/SecondOrder'],
					status: 'complete',
					grammars: [
						{
							label: 'BoundedFormula',
							symbol: 'BoundedFormula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/SecondOrder/Basic.lean',
							line: 78,
							gist: 'Relational second-order formulas & satisfaction (Realize)'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/SecondOrder'],
					status: 'complete',
					grammars: [
						{
							label: 'SO Semiformula',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/SecondOrder/Syntax/Formula.lean',
							line: 15,
							gist: 'Second-order formula syntax with predicate variables'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'mso-s2s',
			shortName: 'MSO / S2S',
			fullName: 'Monadic Second-Order Logic (Words, Trees, S2S)',
			family: 'first-second-order',
			description:
				'Second-order logic restricted to unary (set) quantifiers over finite words, finite trees, and infinite binary trees.',
			differences:
				"Unique to cslib-frontier; includes Büchi–Elgot–Trakhtenbrot (WordMSO), TreeMSO, and Rabin's tree theorem / decidability of S2S.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: [
						'CslibFrontier/Logics/SecondOrder/WordMSO',
						'CslibFrontier/Logics/SecondOrder/TreeMSO',
						'CslibFrontier/Logics/SecondOrder'
					],
					status: 'complete',
					grammars: [
						{
							label: 'IsMonadic',
							symbol: 'IsMonadic',
							kind: 'def',
							file: 'CslibFrontier/Logics/SecondOrder/Monadic.lean',
							line: 87,
							gist: 'Monadic restriction of relational second-order logic'
						},
						{
							label: 'WordMSO Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/SecondOrder/WordMSO/Basic.lean',
							line: 76,
							gist: 'MSO over finite words (automata equivalence & star-free FO)'
						},
						{
							label: 'TreeMSO Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/SecondOrder/TreeMSO/Basic.lean',
							line: 77,
							gist: 'MSO over finite trees & tree-automata compilation'
						},
						{
							label: 'S2S Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/SecondOrder/S2S.lean',
							line: 99,
							gist: "Monadic SO over infinite binary trees + Rabin's decidability theorem"
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'modal',
			shortName: 'Modal (K, Km, Cube)',
			fullName: 'Normal & Multimodal Logic (Modal Cube)',
			family: 'modal-provability',
			description:
				'Kripke-frame modal logics with indexed or unary □/◇ modalities (K, T, B, D, S4, S5, and the 15-system cube).',
			differences:
				"cslib provides the general multimodal K_m framework, denotational semantics, and 15-logic Modal Cube; alc builds directly on cslib's K_m; Foundation has Kripke frame/bisimulation machinery under ProvabilityLogic/Kripke; cslib-frontier formalizes S4 via Gödel's IPC→S4 translation.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/ProvabilityLogic/Kripke'],
					status: 'partial',
					note: 'Kripke semantics & bisimulation infrastructure supporting provability logics',
					grammars: [
						{
							label: 'Modal Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/ProvabilityLogic/Formula.lean',
							line: 14,
							gist: 'Propositional modal formula syntax with □'
						}
					]
				},
				alc: {
					present: true,
					dirs: ['Alc'],
					status: 'complete',
					note: "Reuses cslib's multimodal K_m via Interpretation.toModal",
					grammars: [
						{
							label: 'toModal',
							symbol: 'Interpretation.toModal',
							kind: 'def',
							file: 'Alc/Basic.lean',
							line: 57,
							gist: 'Translates ALC interpretations directly into cslib Modal.Model'
						}
					]
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/Modal'],
					status: 'complete',
					grammars: [
						{
							label: 'Multimodal Prop',
							symbol: 'Proposition',
							kind: 'inductive',
							file: 'Cslib/Logics/Modal/Basic.lean',
							line: 42,
							gist: 'Indexed multimodal proposition AST (◇_ι, atom, neg, implies)'
						},
						{
							label: 'Kripke Model',
							symbol: 'Model',
							kind: 'structure',
							file: 'Cslib/Logics/Modal/Semantics.lean',
							line: 21,
							gist: 'Multimodal Kripke frame & valuation semantics'
						},
						{
							label: 'Unimodal',
							symbol: 'Proposition',
							kind: 'abbrev',
							file: 'Cslib/Logics/Modal/Unimodal/Basic.lean',
							line: 315,
							gist: 'Single-modality Kripke specialization'
						},
						{
							label: 'Modal Cube',
							symbol: 'K',
							kind: 'def',
							file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
							line: 30,
							gist: 'All 15 foundational normal modal logics (K, T, B, D, S4, S5, ...)'
						}
					]
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Foundations/Logic'],
					status: 'partial',
					note: 'Modal S4 & Gödel–McKinsey–Tarski embedding from IPC',
					grammars: [
						{
							label: 'Modal S4 / HilbertProv',
							symbol: 'HilbertProv',
							kind: 'inductive',
							file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
							line: 216,
							gist: 'Hilbert calculus for Modal S4 & faithful translation from IPC'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'provability',
			shortName: 'Provability (GL / Grz)',
			fullName: 'Gödel–Löb & Related Provability Logics',
			family: 'modal-provability',
			description:
				'Modal logics of arithmetic provability: GL (□(□A → A) → □A), GLα, GLβ, Grz, S, D, and A.',
			differences:
				"Implemented exclusively in Foundation, complete with Gentzen calculi, Kripke semantics, Solovay's arithmetical completeness, and fixed-point theorems.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/ProvabilityLogic'],
					status: 'complete',
					grammars: [
						{
							label: 'Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Foundation/ProvabilityLogic/Formula.lean',
							line: 14,
							gist: 'Provability modal formula syntax'
						},
						{
							label: 'Logic.GL',
							symbol: 'Logic.GL',
							kind: 'abbrev',
							file: 'Foundation/ProvabilityLogic/GL/Basic.lean',
							line: 17,
							gist: 'Gödel–Löb logic GL with Solovay arithmetic interpretation'
						},
						{
							label: 'GL Gentzen',
							symbol: 'Gentzen',
							kind: 'inductive',
							file: 'Foundation/ProvabilityLogic/GL/Gentzen/Basic.lean',
							line: 22,
							gist: 'Gentzen sequent calculus for GL (Maehara / CIP)'
						},
						{
							label: 'Logic.Grz',
							symbol: 'Logic.Grz',
							kind: 'abbrev',
							file: 'Foundation/ProvabilityLogic/Grz/Basic.lean',
							line: 16,
							gist: 'Grzegorczyk logic Grz'
						},
						{
							label: 'Logic.S / D / A',
							symbol: 'Logic.S',
							kind: 'abbrev',
							file: 'Foundation/ProvabilityLogic/S/Basic.lean',
							line: 23,
							gist: "Solovay's logic S (and companion logics D and A)"
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'alc',
			shortName: 'ALC',
			fullName: 'Description Logic ALC',
			family: 'modal-provability',
			description:
				'Attributive Language with Complements: concepts, roles, existential/universal value restrictions, TBoxes, and ABoxes.',
			differences:
				"Implemented exclusively in the alc repository as a syntactic/semantic layer embedded into cslib's multimodal K_m.",
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: true,
					dirs: ['Alc'],
					status: 'complete',
					grammars: [
						{
							label: 'Concept',
							symbol: 'Concept',
							kind: 'abbrev',
							file: 'Alc/Basic.lean',
							line: 47,
							gist: 'ALC concept expressions encoded as Modal.Proposition'
						},
						{
							label: 'Interpretation',
							symbol: 'Interpretation',
							kind: 'structure',
							file: 'Alc/Basic.lean',
							line: 50,
							gist: 'Domain, concept extensions, and role relations'
						},
						{
							label: 'TAxiom / TBox',
							symbol: 'TAxiom',
							kind: 'inductive',
							file: 'Alc/Basic.lean',
							line: 94,
							gist: 'Terminological subsumption & equivalence axioms'
						}
					]
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'hml',
			shortName: 'HML',
			fullName: 'Hennessy–Milner Logic',
			family: 'temporal-process',
			description:
				'Action-indexed modal logic over labelled transition systems characterizing bisimilarity.',
			differences: 'Implemented exclusively in cslib on top of Cslib.Logics.Modal and LTS.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/HML'],
					status: 'complete',
					grammars: [
						{
							label: 'HML Proposition',
							symbol: 'Proposition',
							kind: 'abbrev',
							file: 'Cslib/Logics/HML/Basic.lean',
							line: 59,
							gist: 'Action-indexed modal formulas over LTS labels'
						},
						{
							label: 'HML Model',
							symbol: 'Model',
							kind: 'structure',
							file: 'Cslib/Logics/HML/Basic.lean',
							line: 62,
							gist: 'LTS-backed model & bisimilarity characterization'
						}
					]
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'btl',
			shortName: 'BTL',
			fullName: 'Basic Temporal Logic (Tense Logic)',
			family: 'temporal-process',
			description:
				'Bidirectional tense logic with future (F/G) and past (P/H) temporal modalities.',
			differences:
				'Implemented exclusively in cslib as a bidirectional specialization of multimodal logic.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/BTL'],
					status: 'complete',
					grammars: [
						{
							label: 'Direction',
							symbol: 'Direction',
							kind: 'inductive',
							file: 'Cslib/Logics/BTL/Basic.lean',
							line: 35,
							gist: 'Future (F) and past (P) temporal modality index'
						},
						{
							label: 'BTL Proposition',
							symbol: 'Proposition',
							kind: 'abbrev',
							file: 'Cslib/Logics/BTL/Basic.lean',
							line: 48,
							gist: 'Tense logic formulas embedded into Modal.Proposition'
						},
						{
							label: 'BTL Model',
							symbol: 'Model',
							kind: 'structure',
							file: 'Cslib/Logics/BTL/Basic.lean',
							line: 64,
							gist: 'Bidirectional temporal frame & Kripke translation'
						}
					]
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'ltl',
			shortName: 'LTL',
			fullName: 'Linear Temporal Logic',
			family: 'temporal-process',
			description:
				'Linear-time temporal logic over ω-traces (X, U, F, G) compiled to Büchi automata.',
			differences:
				'Implemented exclusively in cslib-frontier with Büchi compilation and decidable satisfiability/validity.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/Temporal'],
					status: 'complete',
					grammars: [
						{
							label: 'LTL Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Temporal/LTLToBuchiAndSatisfiability.lean',
							line: 53,
							gist: 'LTL syntax, trace semantics, Büchi compilation & satisfiability'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'sea-battle',
			shortName: 'Sea Battle',
			fullName: 'Pedagogical Sea-Battle Temporal Example',
			family: 'temporal-process',
			description:
				"Educational chapter ('Batalha Naval') modeling turns/actions and future-contingents.",
			differences: 'Found only in CSwL as a pedagogical Verso chapter.',
			repos: {
				CSwL: {
					present: true,
					dirs: ['CSwL'],
					status: 'pedagogical',
					grammars: [
						{
							label: 'Turn / Attack',
							symbol: 'Turn',
							kind: 'structure',
							file: 'CSwL/SeaBattle.lean',
							line: 81,
							gist: 'Educational game-turn / Sea Battle model'
						}
					]
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'k3',
			shortName: 'K3',
			fullName: 'Strong Kleene Three-Valued Logic',
			family: 'many-valued',
			description:
				'Three-valued logic {false, unknown, true} with strong Kleene truth tables and information order.',
			differences:
				'cslib defines the K3 truth algebra; manyvalued builds a full proof-theoretic development (3-sided sequent calculus, natural deduction, soundness, completeness, semantic cut-elim, compactness, decidability); cslib-frontier recovers K3 as the ι = Unit specialization of TruthValue.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: true,
					dirs: ['Cslib/Logics/Kleene'],
					status: 'complete',
					note: 'Truth algebra & information order (no proof calculus in cslib main yet)',
					grammars: [
						{
							label: 'Kleene.Value',
							symbol: 'Value',
							kind: 'inductive',
							file: 'Cslib/Logics/Kleene/Basic.lean',
							line: 59,
							gist: 'Three-valued lattice (false < unknown < true) + InfoLE order'
						}
					]
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/Paraconsistent'],
					status: 'complete',
					note: 'Recovered as ι = Unit with single designated value det true',
					grammars: [
						{
							label: 'TruthValue Unit',
							symbol: 'TruthValue',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Paraconsistent/TruthValue.lean',
							line: 73,
							gist: 'Parameterized truth lattice yielding K3 at ι = Unit'
						}
					]
				},
				manyvalued: {
					present: true,
					dirs: ['Manyvalued/Logics/Kleene'],
					status: 'complete',
					grammars: [
						{
							label: 'K3 Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'Manyvalued/Logics/Kleene/Semantics.lean',
							line: 55,
							gist: 'Strong Kleene propositional formula & valuation semantics'
						},
						{
							label: 'SignedFormula',
							symbol: 'SignedFormula',
							kind: 'abbrev',
							file: 'Manyvalued/Logics/Kleene/SignedFormula.lean',
							line: 74,
							gist: 'Three-valued signed formulas (F, U, T)'
						},
						{
							label: '3-Sided Sequent',
							symbol: 'Derivation',
							kind: 'inductive',
							file: 'Manyvalued/Logics/Kleene/SequentCalculus/Basic.lean',
							line: 201,
							gist: 'Three-sided sequent calculus + completeness, compactness, decidability'
						},
						{
							label: 'Natural Deduction',
							symbol: 'Derivation',
							kind: 'inductive',
							file: 'Manyvalued/Logics/Kleene/NaturalDeduction/Basic.lean',
							line: 93,
							gist: 'Signed natural deduction calculus + soundness & completeness'
						}
					]
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'lp-fde',
			shortName: 'LP / FDE / ∞-Valued',
			fullName: 'Logic of Paradox, Belnap–Dunn 4-Valued, & Infinite-Valued Paraconsistent Logic',
			family: 'many-valued',
			description:
				"Parameterized truth-value lattice TruthValue(ι) yielding Priest's LP (ι = Unit), Belnap–Dunn FDE (ι = Bool), and infinite-valued paraconsistent/paracomplete matrices.",
			differences:
				'Unique to cslib-frontier; proves finite-domain reduction, decidability, and Dugundji-style separation hierarchies.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/Paraconsistent'],
					status: 'complete',
					grammars: [
						{
							label: 'TruthValue ι',
							symbol: 'TruthValue',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Paraconsistent/TruthValue.lean',
							line: 73,
							gist: 'Bounded modular lattice with De Morgan negation over arbitrary ι'
						},
						{
							label: 'Formula & Matrices',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/Paraconsistent/InfiniteValued.lean',
							line: 135,
							gist: 'Paracomplete & paraconsistent logical matrices (LP, FDE, ∞-valued)'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'hoare-wp',
			shortName: 'Hoare / WP',
			fullName: 'Hoare Logic & Weakest-Precondition Calculi',
			family: 'program-arithmetic',
			description:
				'Compositional semantic Hoare rules (with cost bounds) and weakest-precondition calculi for stateful clients and structured programs.',
			differences:
				'Found only in cslib-frontier (StateTransition/Hoare, CostHoare, WP, and Computability/Program/WP).',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: [
						'CslibFrontier/DataStructure/StateTransition',
						'CslibFrontier/Computability/Program'
					],
					status: 'complete',
					grammars: [
						{
							label: 'Semantic Hoare',
							symbol: 'Hoare',
							kind: 'def',
							file: 'CslibFrontier/DataStructure/StateTransition/Hoare.lean',
							line: 51,
							gist: 'Compositional demonic Hoare rules for stateful clients'
						},
						{
							label: 'CostHoare',
							symbol: 'StateTransitionSpec.CostHoare',
							kind: 'def',
							file: 'CslibFrontier/DataStructure/StateTransition/CostHoare.lean',
							line: 62,
							gist: 'Amortized / cost-tracking Hoare triples'
						},
						{
							label: 'WP (Cost)',
							symbol: 'wp',
							kind: 'def',
							file: 'CslibFrontier/DataStructure/StateTransition/WP.lean',
							line: 55,
							gist: 'Weakest preconditions with state & total cost'
						},
						{
							label: 'WP (Structured)',
							symbol: 'WP',
							kind: 'def',
							file: 'CslibFrontier/Computability/Program/WP.lean',
							line: 54,
							gist: 'Step-indexed weakest preconditions for structured programs'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'bounded-real-arith',
			shortName: 'VPV / RealArith',
			fullName: 'Bounded Arithmetic (VPV) & First-Order Real Arithmetic',
			family: 'program-arithmetic',
			description:
				'Cook–Nguyen two-sorted bounded arithmetic VPV and existential/quantified real arithmetic syntax & solution sets.',
			differences:
				'cslib-frontier formalizes VPV, Sazonov, and RealArithmetic as standalone logic modules; Foundation formalizes first-order Peano/Robinson/bounded arithmetic theories (Q, PA, IΣ₁, R₀) inside Foundation/FirstOrder/Arithmetic.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: true,
					dirs: ['Foundation/FirstOrder/Arithmetic'],
					status: 'complete',
					note: 'Theories in FOL (Q, PA, IΣ₁, R₀, Cobham) rather than a separate logic',
					grammars: [
						{
							label: 'FOL Arithmetic',
							symbol: 'Semiformula',
							kind: 'inductive',
							file: 'Foundation/FirstOrder/Syntax/Classical/Formula.lean',
							line: 28,
							gist: 'First-order arithmetic theories built over classical FOL'
						}
					]
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: true,
					dirs: ['CslibFrontier/Logics/BoundedArithmetic', 'CslibFrontier/Logics/RealArithmetic'],
					status: 'complete',
					grammars: [
						{
							label: 'VPV Theory',
							symbol: 'VPV',
							kind: 'doc',
							file: 'CslibFrontier/Logics/BoundedArithmetic/VPV.lean',
							line: 1,
							gist: 'Cook–Nguyen two-sorted bounded arithmetic theory VPV'
						},
						{
							label: 'RealArith Term',
							symbol: 'Term',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
							line: 45,
							gist: 'Polynomial/arithmetic terms over the reals'
						},
						{
							label: 'RealArith Formula',
							symbol: 'Formula',
							kind: 'inductive',
							file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
							line: 63,
							gist: 'First-order real arithmetic formulas & solution sets'
						}
					]
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: true,
					dirs: ['Foundation/FirstOrder/Arithmetic'],
					status: 'complete',
					note: 'Theories in FOL (Q, PA, IΣ₁, R₀, Cobham) rather than a separate logic',
					grammars: [
						{
							label: 'Arithmetic.Basic',
							symbol: 'Basic',
							kind: 'doc',
							file: 'Foundation/FirstOrder/Arithmetic/Basic.lean',
							line: 1,
							gist: 'First-order arithmetic in Foundation (pre-#855)'
						}
					]
				},
				'unity-of-logic': {
					present: false,
					dirs: [],
					grammars: []
				}
			}
		},
		{
			id: 'ile',
			shortName: 'ILᵉ',
			fullName: 'Extended Intuitionistic Logic (ILᵉ)',
			family: 'propositional',
			description:
				'Intuitionistic logic extended with classical/linear-style connectives (ILe.Formula, ILe.INC) in the unity-of-logic diagram.',
			differences: 'Only formalized in unity-of-logic.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'ILe.Formula and calculus ILe.INC.',
					grammars: [
						{
							label: 'ILe.Formula',
							symbol: 'ILe.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 152,
							gist: 'Extended intuitionistic formulas'
						},
						{
							label: 'ILe.INC',
							symbol: 'INC',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 334,
							gist: 'Extended intuitionistic calculus INC'
						}
					]
				}
			}
		},
		{
			id: 'ille',
			shortName: 'ILLᵉ (ρ / ι)',
			fullName: 'Extended Intuitionistic Linear Logic (ILLᵉ_ρ and ILLᵉ_ι)',
			family: 'linear',
			description:
				'Extended intuitionistic linear logic parameterized by cut restriction: ILLᵉ_ρ (ILC false, cut-eliminable) and ILLᵉ_ι (ILC true, unconstrained).',
			differences: 'Only formalized in unity-of-logic.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'ILLe.Formula with ILLe.ILC false (ILLᵉ_ρ) and ILLe.ILC true (ILLᵉ_ι).',
					grammars: [
						{
							label: 'ILLe.Formula',
							symbol: 'ILLe.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 99,
							gist: 'Extended intuitionistic linear formulas'
						},
						{
							label: 'ILLe.ILC',
							symbol: 'ILC',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 168,
							gist: 'Extended intuitionistic linear calculus ILC (false=ρ, true=ι)'
						}
					]
				}
			}
		},
		{
			id: 'cll-neg',
			shortName: 'CLL⁻',
			fullName: 'Classical Linear Logic without Polarities (CLL⁻)',
			family: 'linear',
			description:
				'Classical linear logic obtained by discarding polarities / De Morgan involutive negation (CLLneg.Formula, CLLneg.CLC).',
			differences: 'Only formalized in unity-of-logic.',
			repos: {
				CSwL: {
					present: false,
					dirs: [],
					grammars: []
				},
				Foundation: {
					present: false,
					dirs: [],
					grammars: []
				},
				'Foundation-pre-855': {
					present: false,
					dirs: [],
					grammars: []
				},
				alc: {
					present: false,
					dirs: [],
					grammars: []
				},
				cslib: {
					present: false,
					dirs: [],
					grammars: []
				},
				'cslib-frontier': {
					present: false,
					dirs: [],
					grammars: []
				},
				manyvalued: {
					present: false,
					dirs: [],
					grammars: []
				},
				'unity-of-logic': {
					present: true,
					dirs: ['RequestProject/Logics'],
					status: 'complete',
					note: 'CLLneg.Formula and calculus CLLneg.CLC.',
					grammars: [
						{
							label: 'CLLneg.Formula',
							symbol: 'CLLneg.Formula',
							kind: 'inductive',
							file: 'RequestProject/Logics/Formulas.lean',
							line: 175,
							gist: 'Unpolarized classical linear formulas'
						},
						{
							label: 'CLLneg.CLC',
							symbol: 'CLC',
							kind: 'inductive',
							file: 'RequestProject/Logics/Calculi.lean',
							line: 382,
							gist: 'Unpolarized classical linear calculus CLC'
						}
					]
				}
			}
		}
	]
} satisfies LogicInfoPayload;
