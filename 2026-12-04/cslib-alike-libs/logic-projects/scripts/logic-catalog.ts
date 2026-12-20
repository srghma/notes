/**
 * Hand-maintained logic catalog.
 *
 * This file layers corrections on top of the auto-generated base catalog
 * (scripts/logic-catalog.generated.ts). The base is a one-time migration
 * from the old generated data; corrections below are curated manually
 * based on the audit in 02-AUDIT.md.
 *
 * Correction types:
 *   - QUARANTINE: mark relations as 'rejected' with a reason
 *   - EVIDENCE: attach EvidenceRef entries and mark 'verified'
 *   - REDIRECT: change relation kind or endpoints
 *   - DOWNGRADE: change status from 'verified' to 'unverified'
 */
import type {
	CatalogNode,
	CatalogRelation,
	EvidenceRef,
	Implementation,
	LogicCatalog
} from '../src/lib/data/types';
import baseCatalog from './logic-catalog.generated';

// ─────────────────────────────────────────────────────────────────────────────
// Batch 1: Safety quarantine — clearly wrong or unsupported relations
// ─────────────────────────────────────────────────────────────────────────────

interface Quarantine {
	relationId: string;
	reason: string;
	auditRef: string;
}

const QUARANTINE: Quarantine[] = [
	// Wrong-kind strength relations (validator errors)
	{
		relationId: 'zoo-9',
		reason:
			'Boolean clones are operation algebras, not sublogics of CPC. Use algebraic-classification edge instead.',
		auditRef: 'T3.2 zoo-9: wrong-kind'
	},
	{
		relationId: 'zoo-10',
		reason:
			'Strength relation between two frameworks (boolean-clones → polymorphism). Use specialization edge.',
		auditRef: 'T3.2 zoo-10: wrong-kind'
	},
	{
		relationId: 'zoo-11',
		reason: 'Proof systems are not sublogics of CPC. Use per-calculus proof-calculus-for edges.',
		auditRef: 'T3.2 zoo-11: wrong-kind'
	},
	{
		relationId: 'zoo-50',
		reason: 'VPV is two-sorted bounded arithmetic, not a fragment of SOL. No bridge proved.',
		auditRef: 'T2.3/T3.2 zoo-50: wrong-kind, unsupported'
	},

	// Wrong source/target system
	{
		relationId: 'zoo-2',
		reason:
			'Proved statement is LJm→INC conservativity, not MPC→ILE. Replace with il-ljm → inc (conservative-extension).',
		auditRef: 'T3.2 zoo-2: wrong source system'
	},
	{
		relationId: 'zoo-6',
		reason:
			'Unity CLC is separate from LLK. Only CLLneg.T → ILLe translation exists. Use translation to ill-extended.',
		auditRef: 'T2.5/T3.2 zoo-6: wrong system'
	},
	{
		relationId: 'zoo-29',
		reason: 'CSwL HOL is pedagogical. No compiled SOL→HOL bridge found.',
		auditRef: 'T3.2 zoo-29: wrong-kind/unsupported'
	},
	{
		relationId: 'zoo-39',
		reason: 'SeaBattle is Battleship grammar/game, not future contingents. Not a temporal logic.',
		auditRef: 'T3.2 zoo-39: wrong'
	},

	// Unsupported VPV edges
	{
		relationId: 'zoo-49',
		reason:
			'No formal relation between VPV and IΣ₀+Ω₁ found. KPT file explicitly disclaims PV/PV₁ connection.',
		auditRef: 'T2.3/T3.2 zoo-49: unsupported'
	},

	// Wrong-kind program logic edges
	{
		relationId: 'zoo-52',
		reason:
			'Hoare/WP assertions are arbitrary state predicates, not FOL formulas. Use assertion-language edge.',
		auditRef: 'T3.2 zoo-52: wrong-kind'
	},
	{
		relationId: 'zoo-53',
		reason: 'No HOL import/translation for Hoare/WP. CSwL HOL is pedagogical.',
		auditRef: 'T3.2 zoo-53: wrong-kind/unsupported'
	},

	// Wrong-kind provability→arithmetic edges (should be provability-logic-of)
	{
		relationId: 'zoo-54',
		reason:
			'Proved relation is PL(PA) ≊ GL, not a plain translation. Use provability-logic-of edge.',
		auditRef: 'T3.2 zoo-54: wrong-kind'
	},
	{
		relationId: 'zoo-55',
		reason:
			'Proved relation is PL(PA,TA) ≊ S, not S→TA translation. Use provability-logic-of edge.',
		auditRef: 'T3.2 zoo-55: wrong-kind'
	},
	{
		relationId: 'zoo-56',
		reason: 'Proved relation is PL(PA,PA+Con) ≊ GLα{0}. Use relative-provability-logic edge.',
		auditRef: 'T3.2 zoo-56: wrong-kind'
	},
	{
		relationId: 'zoo-57',
		reason: 'Proved relation is PL(PA∪Incon PA) ≊ GL+□⊥1. Use relative-provability-logic edge.',
		auditRef: 'T3.2 zoo-57: wrong-kind'
	},

	// Unsupported cross-repo inclusions
	{
		relationId: 'zoo-18',
		reason:
			'No propositional-fragment theorem between IPC and IFOL found. Use fragment-of after adding embedding.',
		auditRef: 'T3.2 zoo-18: unsupported'
	},
	{
		relationId: 'zoo-19',
		reason: 'No CPC-fragment theorem between CPC and FOL found.',
		auditRef: 'T3.2 zoo-19: unsupported'
	},
	{
		relationId: 'zoo-20',
		reason:
			'Intuitionistic and classical FOL syntax are separate. Use axiomatic-extension only after bridge.',
		auditRef: 'T3.2 zoo-20: unsupported'
	},
	{
		relationId: 'zoo-24',
		reason: 'No word-MSO→SOL bridge found. Monadic.lean concerns monadic ESO, not full bridge.',
		auditRef: 'T3.2 zoo-24: unsupported'
	},
	{
		relationId: 'zoo-25',
		reason: 'No SOL embedding for TreeMSO found.',
		auditRef: 'T3.2 zoo-25: unsupported'
	},
	{
		relationId: 'zoo-26',
		reason: 'S2S explicitly distinct from finite TreeMSO. No SOL bridge found.',
		auditRef: 'T3.2 zoo-26: unsupported'
	},
	{
		relationId: 'zoo-27',
		reason: 'No unary-chain translation from WordMSO to TreeMSO found.',
		auditRef: 'T3.2 zoo-27: unverified'
	},
	{
		relationId: 'zoo-28',
		reason: 'No finite-subtree translation from TreeMSO to S2S found.',
		auditRef: 'T3.2 zoo-28: unverified'
	},

	// Unsupported modal→FOL standard translation
	{
		relationId: 'zoo-34',
		reason: 'Only CSwL documentation claim found. No Lean standard translation theorem.',
		auditRef: 'T3.2 zoo-34: unsupported'
	},
	{
		relationId: 'zoo-35',
		reason: 'FiniteVariable translates FOᵏ→FO, not modal→FO². Only documentation claim exists.',
		auditRef: 'T3.2 zoo-35: unsupported'
	},
	{
		relationId: 'zoo-36',
		reason: 'No standard-translation theorem for BTL found.',
		auditRef: 'T3.2 zoo-36: unsupported'
	},
	{
		relationId: 'zoo-38',
		reason: 'Only documentation claim for Kamp theorem. No Lean translation found.',
		auditRef: 'T3.2 zoo-38: unsupported'
	},

	// Wrong target for provability logics
	{
		relationId: 'zoo-40',
		reason: 'GL is K4+Löb, not extension of every multimodal Kₘ. Add K4 node first.',
		auditRef: 'T3.2 zoo-40: wrong target'
	},
	{
		relationId: 'zoo-41',
		reason: 'Grz is 4+T+Grz, not generic modal extension. Add S4 node first.',
		auditRef: 'T3.2 zoo-41: wrong target'
	},
	{
		relationId: 'zoo-47',
		reason: 'Formal GMT result is IPC→S4, not IPC→Grz. Grz GMT theorem not found.',
		auditRef: 'T3.2 zoo-47: wrong target/partial'
	},

	// Wrong direction/kind arithmetic edges
	{
		relationId: 'zoo-48',
		reason:
			'EQ is a theory in arbitrary FOL language. Use "EQ formulated-in fol-classical", not FOL→EQ translation.',
		auditRef: 'T3.2 zoo-48: wrong direction/kind'
	},
	{
		relationId: 'zoo-51',
		reason:
			'RealArithmetic is polynomial formulas, not full FOL ℝ. No Tarski–Seidenberg theorem found.',
		auditRef: 'T3.2 zoo-51: wrong direction/unsupported'
	},

	// Wrong domain LTL edges
	{
		relationId: 'zoo-37',
		reason: 'LTL is over ωSequence, WordMSO FO[<] is over finite List words. Different domains.',
		auditRef: 'T3.2 zoo-37: wrong domain'
	},

	// Unsupported merged linear logic edges
	{
		relationId: 'zoo-4',
		reason: 'No dedicated cslib MELL fragment predicate found. Split by repository first.',
		auditRef: 'T3.2 zoo-4: unsupported as merged'
	},
	{
		relationId: 'zoo-5',
		reason: 'No dedicated cslib MELL predicate. Full CLL syntax is not a MELL fragment.',
		auditRef: 'T3.2 zoo-5: unsupported as merged'
	},
	{
		relationId: 'zoo-7',
		reason:
			'No K3-consequence→CPC inclusion theorem found. K3 has no tautologies but no bridge proved.',
		auditRef: 'T3.2 zoo-7: unsupported'
	},
	{
		relationId: 'zoo-8',
		reason: 'LP/FDE matrices are merged. Split per matrix before asserting CPC inclusion.',
		auditRef: 'T3.2 zoo-8: wrong-kind/merged'
	},
	{
		relationId: 'zoo-12',
		reason: 'QBF is separate inductive. Only CNF embedding found, not general inclusion.',
		auditRef: 'T3.2 zoo-12: unsupported as general inclusion'
	},
	{
		relationId: 'zoo-21',
		reason: 'FOᵏ→FO is translation, not sublogic. FOᵏ→Cᵏ is separate. Strictness unverified.',
		auditRef: 'T3.2 zoo-21: wrong-kind'
	},
	{
		relationId: 'zoo-22',
		reason: 'Merged FO(LFP/TC) node hides different expressive powers. Split by operator.',
		auditRef: 'T3.2 zoo-22: wrong-kind for merged node'
	},
	{
		relationId: 'zoo-23',
		reason:
			'ESO→SO and SO→SO(LFP) proved, not FO(LFP/TC)→SOL directly. Add definability translation.',
		auditRef: 'T3.2 zoo-23: unsupported as drawn'
	},
	{
		relationId: 'zoo-30',
		reason:
			'No CPC inclusion theorem for modal logic found. Use K-over-CPC axiomatic-extension after adding one.',
		auditRef: 'T3.2 zoo-30: unsupported'
	},
	{
		relationId: 'zoo-33',
		reason:
			'BTL proposition is alias of modal proposition. Direction is reversed: use BTL→modal specialization.',
		auditRef: 'T3.2 zoo-33: wrong direction'
	}
];

// ─────────────────────────────────────────────────────────────────────────────
// Batch 2: Arithmetic edges — attach evidence from audit T3.1
// All 34 arithmetic edges are marked "correct" in the audit.
// ─────────────────────────────────────────────────────────────────────────────

interface ArithmeticEvidence {
	relationId: string;
	evidence: EvidenceRef[];
}

const ARITHMETIC_EVIDENCE: ArithmeticEvidence[] = [
	{
		relationId: 'arith-0',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 24
			}
		]
	},
	{
		relationId: 'arith-1',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 30
			}
		]
	},
	{
		relationId: 'arith-2',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 22
			}
		]
	},
	{
		relationId: 'arith-3',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 28
			}
		]
	},
	{
		relationId: 'arith-4',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 20
			}
		]
	},
	{
		relationId: 'arith-5',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
				declaration: '',
				line: 74
			}
		]
	},
	{
		relationId: 'arith-6',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
				declaration: '',
				line: 34
			}
		]
	},
	{
		relationId: 'arith-7',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
				declaration: '',
				line: 749
			}
		]
	},
	{
		relationId: 'arith-8',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 58
			}
		]
	},
	{
		relationId: 'arith-9',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
				declaration: '',
				line: 104
			}
		]
	},
	{
		relationId: 'arith-10',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 56
			}
		]
	},
	{
		relationId: 'arith-11',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 38
			}
		]
	},
	{
		relationId: 'arith-12',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 60
			}
		]
	},
	{
		relationId: 'arith-13',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 52
			}
		]
	},
	{
		relationId: 'arith-14',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 32
			}
		]
	},
	{
		relationId: 'arith-15',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
				declaration: '',
				line: 153
			}
		]
	},
	{
		relationId: 'arith-16',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
				declaration: '',
				line: 71
			}
		]
	},
	{
		relationId: 'arith-17',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 54
			}
		]
	},
	{
		relationId: 'arith-18',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 34
			}
		]
	},
	{
		relationId: 'arith-19',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 36
			}
		]
	},
	{
		relationId: 'arith-20',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 15
			},
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Second.lean',
				declaration: '',
				line: 35
			}
		]
	},
	{
		relationId: 'arith-21',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 19
			},
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Second.lean',
				declaration: '',
				line: 40
			}
		]
	},
	{
		relationId: 'arith-22',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 17
			}
		]
	},
	{
		relationId: 'arith-23',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 42
			}
		]
	},
	{
		relationId: 'arith-24',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 40
			}
		]
	},
	{
		relationId: 'arith-25',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
				declaration: '',
				line: 44
			}
		]
	},
	{
		relationId: 'arith-26',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 21
			}
		]
	},
	{
		relationId: 'arith-27',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 25
			}
		]
	},
	{
		relationId: 'arith-28',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 27
			}
		]
	},
	{
		relationId: 'arith-29',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
				declaration: '',
				line: 23
			}
		]
	},
	{
		relationId: 'arith-30',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
				declaration: '',
				line: 286
			}
		]
	},
	{
		relationId: 'arith-31',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
				declaration: '',
				line: 576
			}
		]
	},
	{
		relationId: 'arith-32',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
				declaration: '',
				line: 111
			}
		]
	},
	{
		relationId: 'arith-33',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
				declaration: '',
				line: 117
			}
		]
	}
];

// ─────────────────────────────────────────────────────────────────────────────
// Batch 3: Provability edges — from audit T2.7 and T3.2
// ─────────────────────────────────────────────────────────────────────────────

const PROVABILITY_EVIDENCE: ArithmeticEvidence[] = [
	// Correct strict inclusions
	{
		relationId: 'zoo-42',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/Example.lean',
				declaration: '',
				line: 31
			},
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/GLPlusBoxBot/Basic.lean',
				declaration: '',
				line: 54
			}
		]
	},
	{
		relationId: 'zoo-43',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/Example.lean',
				declaration: '',
				line: 43
			}
		]
	},
	{
		relationId: 'zoo-44',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/Example.lean',
				declaration: '',
				line: 51
			}
		]
	},
	// Non-strict only — strictness requires [Inhabited α]
	{
		relationId: 'zoo-45',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/A/Basic.lean',
				declaration: '',
				line: 107
			}
		]
	},
	{
		relationId: 'zoo-46',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/ProvabilityLogic/D/Basic.lean',
				declaration: '',
				line: 38
			}
		]
	}
];

// Relations that should be DOWNGRADED from ssub to sub (non-strict only)
const DOWNGRADE_TO_NON_STRICT = new Set(['zoo-45', 'zoo-46', 'zoo-0', 'zoo-1']);

// Relations that should change from strength kind to non-strength kind
const RECLASSIFY_KIND: Record<string, { kind: string; note: string }> = {
	'zoo-3': {
		kind: 'translation',
		note: 'Conservativity proved only for ι=false. Use translation edge + separate conditional conservativity edge. (audit T3.2 zoo-3)'
	},
	'zoo-31': {
		kind: 'specialization',
		note: 'ALC is a notational variant reusing cslib Kₘ. Use specialization, not strength. (audit T3.2 zoo-31)'
	},
	'zoo-32': {
		kind: 'specialization',
		note: 'HML is action-indexed modal alias. Use specialization, not strength. (audit T3.2 zoo-32)'
	}
};

// ─────────────────────────────────────────────────────────────────────────────
// Batch 4: Unity translations — from audit T2.4 and T3.2
// ─────────────────────────────────────────────────────────────────────────────

const UNITY_EVIDENCE: ArithmeticEvidence[] = [
	{
		relationId: 'zoo-13',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'IL.girard',
				line: 99
			}
		]
	},
	{
		relationId: 'zoo-14',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'ILe.T',
				line: 75
			}
		]
	},
	{
		relationId: 'zoo-15',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'CLLneg.T',
				line: 129
			}
		]
	},
	{
		relationId: 'zoo-16',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'CL.Twn',
				line: 142
			}
		]
	},
	{
		relationId: 'zoo-17',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'CL.Tbang',
				line: 88
			}
		]
	}
];

// Evidence for downgraded/reclassified relations
const CORRECTION_EVIDENCE: ArithmeticEvidence[] = [
	// zoo-0: mpc → ipc non-strict (only weakerThan_of_le proved)
	{
		relationId: 'zoo-0',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/Propositional/Hilbert/Basic.lean',
				declaration: '',
				line: 89
			}
		]
	},
	// zoo-1: ipc → cpc non-strict
	{
		relationId: 'zoo-1',
		evidence: [
			{
				repo: 'Foundation',
				file: 'Foundation/Propositional/Hilbert/Basic.lean',
				declaration: '',
				line: 89
			},
			{ repo: 'cslib', file: 'Cslib/Logics/Propositional/Defs.lean', declaration: '', line: 91 }
		]
	},
	// zoo-31: alc → modal specialization
	{
		relationId: 'zoo-31',
		evidence: [{ repo: 'alc', file: 'Alc/Basic.lean', declaration: '', line: 14 }]
	},
	// zoo-32: hml → modal specialization
	{
		relationId: 'zoo-32',
		evidence: [{ repo: 'cslib', file: 'Cslib/Logics/HML/Basic.lean', declaration: '', line: 68 }]
	},
	// zoo-3: ill → ille translation (ILL.embed)
	{
		relationId: 'zoo-3',
		evidence: [
			{
				repo: 'unity-of-logic',
				file: 'RequestProject/Logics/Translations.lean',
				declaration: 'ILL.embed',
				line: 50
			}
		]
	}
];

// ─────────────────────────────────────────────────────────────────────────────
// Batch 5: Node implementation curation
// Replace inherited family-row implementations with per-node curated impls.
// Based on audit T1.1/T2.1: which declarations actually exist in each repo.
// ─────────────────────────────────────────────────────────────────────────────

// Map: node id → curated implementations (replaces inherited ones)
const CURATED_NODE_IMPLS: Record<string, Implementation[]> = {
	'arith:𝗘𝗤 ℒₒᵣ': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Syntax/Classical/Eq.lean',
			declaration: 'Eq',
			line: 59,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Basic/Eq.lean',
			declaration: 'eqAxiom',
			line: 52,
			status: 'verified'
		}
	],
	'arith:𝗥₀': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
			declaration: 'R0',
			line: 28,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
			declaration: 'R0',
			line: 15,
			status: 'verified'
		}
	],
	'arith:𝗥': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
			declaration: 'R',
			line: 31,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗤': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Q/Basic.lean',
			declaration: 'RobinsonQ',
			line: 35,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Q/Basic.lean',
			declaration: 'RobinsonQ',
			line: 15,
			status: 'verified'
		}
	],
	'arith:𝗣𝗔⁻': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
			declaration: 'PeanoMinus',
			line: 57,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
			declaration: 'PeanoMinus',
			line: 35,
			status: 'verified'
		}
	],
	'arith:𝗜𝗢𝗽𝗲𝗻': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IOpen',
			line: 52,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IOpen',
			line: 29,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺₀': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 61,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 37,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 61,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 37,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺2': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 61,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'ISigma',
			line: 37,
			status: 'verified'
		}
	],
	'arith:𝗜𝚷₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IPi',
			line: 69,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IPi',
			line: 43,
			status: 'verified'
		}
	],
	'arith:𝗜𝚷2': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IPi',
			line: 69,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IPi',
			line: 43,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺⁺₀': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IBroadSigma',
			line: 83,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗜𝚺⁺₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'IBroadSigma',
			line: 83,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗣𝗔': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'Peano',
			line: 99,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'Peano',
			line: 53,
			status: 'verified'
		}
	],
	'arith:𝗟𝚺1': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'LSigma',
			line: 115,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗟𝚺2': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'LSigma',
			line: 115,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗟𝚷1': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'LPi',
			line: 119,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗕𝚺0': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'BSigma',
			line: 147,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗕𝚺₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'BSigma',
			line: 147,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗕𝚺2': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'BSigma',
			line: 147,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗕𝚷0': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'BPi',
			line: 153,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗕𝚷1': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
			declaration: 'BPi',
			line: 153,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗜𝚫₀': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
			declaration: 'IDelta',
			line: 29,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗜𝚫₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
			declaration: 'IDelta',
			line: 29,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗜𝚫 2': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
			declaration: 'IDelta',
			line: 29,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗜𝚺₀ ∪ 𝝮₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
			declaration: '_root_.FFL.Omega1',
			line: 24,
			status: 'verified'
		}
		// pre-855 has only the sentence, not the theory abbrev
	],
	'arith:𝗘𝗔': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
			declaration: 'ElementaryArithmetic',
			line: 25,
			status: 'verified'
		}
		// NOT in pre-855 (audit T2.1)
	],
	'arith:𝗧𝗔': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Arithmetic/TA/Basic.lean',
			declaration: 'FirstOrderTrueArith',
			line: 8,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Arithmetic/TA/Basic.lean',
			declaration: 'FirstOrderTrueArith',
			line: 8,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.FFL.FirstOrder.Theory.Con',
			line: 64,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.LO.FirstOrder.Theory.Con',
			line: 61,
			status: 'verified'
		}
	],
	'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Incon 𝗜𝚺₁': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.FFL.FirstOrder.Theory.Incon',
			line: 66,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.LO.FirstOrder.Theory.Incon',
			line: 63,
			status: 'verified'
		}
	],
	'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.FFL.FirstOrder.Theory.Con',
			line: 64,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.LO.FirstOrder.Theory.Con',
			line: 61,
			status: 'verified'
		}
	],
	'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔': [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.FFL.FirstOrder.Theory.Incon',
			line: 66,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
			declaration: '_root_.LO.FirstOrder.Theory.Incon',
			line: 63,
			status: 'verified'
		}
	],
	'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔)':
		[
			{
				repo: 'Foundation',
				file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
				declaration: '_root_.FFL.FirstOrder.Theory.Con',
				line: 64,
				status: 'verified',
				note: 'Iterated Con/Incon extension, built from Con and Incon abbreviations'
			},
			{
				repo: 'Foundation-pre-855',
				file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
				declaration: '_root_.LO.FirstOrder.Theory.Con',
				line: 61,
				status: 'verified',
				note: 'Iterated Con/Incon extension, built from Con and Incon abbreviations'
			}
		],

	// ─────────────────────────────────────────────────────────────────────────
	// Non-arithmetic nodes: cpc, ipc, ifol, fol-classical
	// Fixes: pre-855 declaration name differences (HilbertProof vs Hilbert.Proof,
	// HeytingSemantics vs Heyting.Model, IntKripke vs Kripke.Mod) and missing
	// pre-855 ifol Formula/Deduction implementations.
	// ─────────────────────────────────────────────────────────────────────────

	cpc: [
		{
			repo: 'CSwL',
			file: 'CSwL/Logic/PL.lean',
			declaration: 'Formula',
			line: 53,
			status: 'pedagogical'
		},
		{
			repo: 'CSwL',
			file: 'CSwL/Logic/Proof.lean',
			declaration: 'double',
			line: 56,
			status: 'pedagogical'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Formula/Basic.lean',
			declaration: 'Formula',
			line: 13,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Entailment/Cl.lean',
			declaration: 'DNE',
			line: 11,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Hilbert/Basic.lean',
			declaration: 'Hilbert.Proof',
			line: 35,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/LK/Basic.lean',
			declaration: 'LK.Derivation',
			line: 12,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Boolean/Tait.lean',
			declaration: 'consistentTheory',
			line: 64,
			status: 'verified'
		},
		{
			repo: 'cslib',
			file: 'Cslib/Logics/Propositional/Defs.lean',
			declaration: 'Proposition',
			line: 43,
			status: 'verified'
		},
		{
			repo: 'cslib',
			file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
			declaration: 'Derivation',
			line: 93,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
			declaration: 'eval',
			line: 47,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/Propositional/CNF.lean',
			declaration: 'CNF',
			line: 67,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/Propositional/DNF.lean',
			declaration: 'DNF',
			line: 50,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Formula/Basic.lean',
			declaration: 'Formula',
			line: 13,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Entailment/Cl.lean',
			declaration: 'DNE',
			line: 11,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Hilbert/Basic.lean',
			declaration: 'HilbertProof',
			line: 35,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Boolean/Tait.lean',
			declaration: 'consistentTheory',
			line: 64,
			status: 'verified'
		},
		{
			repo: 'unity-of-logic',
			file: 'RequestProject/Logics/Formulas.lean',
			declaration: 'CL.Formula',
			line: 40,
			status: 'verified'
		},
		{
			repo: 'unity-of-logic',
			file: 'RequestProject/Logics/Calculi.lean',
			declaration: 'LK',
			line: 57,
			status: 'verified'
		}
	],

	ipc: [
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Entailment/Int.lean',
			declaration: 'Int',
			line: 64,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Heyting/Semantics.lean',
			declaration: 'Heyting.Model',
			line: 43,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/Propositional/Dialectica/Basic.lean',
			declaration: 'Realizable',
			line: 40,
			status: 'verified'
		},
		{
			repo: 'cslib',
			file: 'Cslib/Logics/Propositional/Defs.lean',
			declaration: 'IPL',
			line: 91,
			status: 'verified'
		},
		{
			repo: 'cslib',
			file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
			declaration: 'Derivation',
			line: 93,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
			declaration: 'IPCProvable',
			line: 188,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
			declaration: 'eval',
			line: 47,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Entailment/Int.lean',
			declaration: 'Int',
			line: 71,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Heyting/Semantics.lean',
			declaration: 'HeytingSemantics',
			line: 40,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/Propositional/Dialectica/Basic.lean',
			declaration: 'Realizable',
			line: 38,
			status: 'verified'
		},
		{
			repo: 'unity-of-logic',
			file: 'RequestProject/Logics/Formulas.lean',
			declaration: 'IL.Formula',
			line: 59,
			status: 'verified'
		},
		{
			repo: 'unity-of-logic',
			file: 'RequestProject/Logics/Calculi.lean',
			declaration: 'LJ',
			line: 92,
			status: 'verified'
		}
	],

	ifol: [
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Syntax/Intuitionistic/Formula.lean',
			declaration: 'Semiformulaᵢ',
			line: 20,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/LJ/Basic.lean',
			declaration: 'Derivation',
			line: 46,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
			declaration: 'Kripke.Mod',
			line: 295,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Intuitionistic/Formula.lean',
			declaration: 'Semiformulaᵢ',
			line: 18,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Intuitionistic/Deduction.lean',
			declaration: 'Intuitionistic',
			line: 41,
			status: 'verified'
		},
		{
			repo: 'Foundation-pre-855',
			file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
			declaration: 'IntKripke',
			line: 262,
			status: 'verified'
		}
	],

	'fol-classical': [
		{
			repo: 'CSwL',
			file: 'CSwL/Logic/FOL.lean',
			declaration: 'Variable',
			line: 45,
			status: 'pedagogical'
		},
		{
			repo: 'CSwL',
			file: 'CSwL/ModelChecking.lean',
			declaration: 'DET',
			line: 101,
			status: 'pedagogical'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Syntax/Classical/Formula.lean',
			declaration: 'Semiformula',
			line: 28,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/LK/Basic.lean',
			declaration: 'LK.Derivation',
			line: 60,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Tarski/Model.lean',
			declaration: 'Model',
			line: 15,
			status: 'verified'
		},
		{
			repo: 'Foundation',
			file: 'Foundation/FirstOrder/Kripke/Classical.lean',
			declaration: 'WeaklyForces',
			line: 21,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/FirstOrder/Basic.lean',
			declaration: 'atVar',
			line: 93,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/FirstOrder/EhrenfeuchtFraisse/Basic.lean',
			declaration: 'PartialIso',
			line: 87,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/FirstOrder/Locality/Gaifman.lean',
			declaration: 'gaifmanGraph',
			line: 83,
			status: 'verified'
		},
		{
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/FirstOrder/Trakhtenbrot/Sentence.lean',
			declaration: 'singleRel',
			line: 107,
			status: 'verified'
		}
	],

	// ─────────────────────────────────────────────────────────────────────────
	// Provability logic nodes — each gets its specific declaration
	// (audit T1.1: split every logic; T2.7: evidence for each)
	// ─────────────────────────────────────────────────────────────────────────

	'prov:GL': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/GL/Basic.lean',
			declaration: 'Logic.GL',
			line: 17,
			status: 'verified'
		}
	],
	'prov:GLPlusBoxBot1': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/GLPlusBoxBot/Basic.lean',
			declaration: 'Logic.GLPlusBoxBot',
			line: 26,
			status: 'verified'
		}
	],
	'prov:GLAlpha0': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/GLAlpha/Basic.lean',
			declaration: 'Logic.GLAlpha',
			line: 20,
			status: 'verified'
		}
	],
	'prov:A': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/A/Basic.lean',
			declaration: 'Logic.A',
			line: 27,
			status: 'verified'
		}
	],
	'prov:D': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/D/Basic.lean',
			declaration: 'Logic.D',
			line: 20,
			status: 'verified'
		}
	],
	'prov:S': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/S/Basic.lean',
			declaration: 'Logic.S',
			line: 23,
			status: 'verified'
		}
	],
	'prov:Grz': [
		{
			repo: 'Foundation',
			file: 'Foundation/ProvabilityLogic/Grz/Basic.lean',
			declaration: 'Logic.Grz',
			line: 16,
			status: 'verified'
		}
	]
};

// ─────────────────────────────────────────────────────────────────────────────
// Apply corrections to the base catalog
// ─────────────────────────────────────────────────────────────────────────────

function applyCorrections(base: LogicCatalog): LogicCatalog {
	const quarantineMap = new Map(QUARANTINE.map((q) => [q.relationId, q]));
	const evidenceMap = new Map<string, EvidenceRef[]>();
	for (const item of [
		...ARITHMETIC_EVIDENCE,
		...PROVABILITY_EVIDENCE,
		...UNITY_EVIDENCE,
		...CORRECTION_EVIDENCE
	]) {
		evidenceMap.set(item.relationId, item.evidence);
	}

	// Apply curated implementations to nodes
	const nodes: CatalogNode[] = base.nodes.map((node) => {
		const curated = CURATED_NODE_IMPLS[node.id];
		if (curated) {
			return { ...node, implementations: curated };
		}
		return node;
	});

	// Add missing GLβ node (audit T1.1/T2.7: GLβ is defined but not in the graph)
	if (!nodes.some((n) => n.id === 'prov:GLBeta')) {
		nodes.push({
			id: 'prov:GLBeta',
			label: 'GLβ',
			subtitle: 'GL with β-rule (cofinite X)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/GLBeta/Basic.lean',
					declaration: 'Logic.GLBeta',
					line: 24,
					status: 'verified'
				}
			],
			notes: 'Added in provability/modal batch — audit T1.1'
		});
	}

	// ─────────────────────────────────────────────────────────────────────────
	// FO/SO batch: split merged nodes (audit T4.1)
	// All relations referencing these nodes are already quarantined.
	// ─────────────────────────────────────────────────────────────────────────

	// Split fo-lfp-tc → fo-lfp, fo-ifp, fo-pfp, fo-tc, fo-dtc
	const foLfpTcIdx = nodes.findIndex((n) => n.id === 'fo-lfp-tc');
	if (foLfpTcIdx >= 0) {
		nodes.splice(foLfpTcIdx, 1);
	}
	const foOperatorNodes: CatalogNode[] = [
		{
			id: 'fo-lfp',
			label: 'FO(LFP)',
			subtitle: 'First-order logic with least fixed point operator',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/LeastFixedPoint.lean',
					declaration: 'Formula',
					line: 72,
					status: 'verified'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		},
		{
			id: 'fo-ifp',
			label: 'FO(IFP)',
			subtitle: 'First-order logic with inflationary fixed point operator',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/InflationaryFixedPoint.lean',
					declaration: 'Formula',
					line: 78,
					status: 'verified'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		},
		{
			id: 'fo-pfp',
			label: 'FO(PFP)',
			subtitle: 'First-order logic with partial fixed point operator',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/PartialFixedPoint.lean',
					declaration: 'Formula',
					line: 78,
					status: 'verified'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		},
		{
			id: 'fo-tc',
			label: 'FO(TC)',
			subtitle: 'First-order logic with transitive closure operator',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/TransitiveClosure.lean',
					declaration: 'shape',
					line: 86,
					status: 'verified'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		},
		{
			id: 'fo-dtc',
			label: 'FO(DTC)',
			subtitle: 'First-order logic with deterministic transitive closure',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/DeterministicTransitiveClosure.lean',
					declaration: 'toTC',
					line: 191,
					status: 'verified',
					note: 'FO(DTC) reuses FO(TC) syntax with DTC.interpretation'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		}
	];
	nodes.push(...foOperatorNodes);

	// Split fo-finite-var → fo-k, c-k
	const foFiniteVarIdx = nodes.findIndex((n) => n.id === 'fo-finite-var');
	if (foFiniteVarIdx >= 0) {
		nodes.splice(foFiniteVarIdx, 1);
	}
	const foFiniteVarNodes: CatalogNode[] = [
		{
			id: 'fo-k',
			label: 'FOᵏ',
			subtitle: 'First-order logic with k variables',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/FiniteVariable/Basic.lean',
					declaration: 'GenFormula',
					line: 97,
					status: 'verified'
				}
			],
			notes: 'Split from fo-finite-var — audit T4.1'
		},
		{
			id: 'c-k',
			label: 'Cᵏ',
			subtitle: 'Counting logic with k variables',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/FiniteVariable/Counting.lean',
					declaration: 'CountingFormula',
					line: 102,
					status: 'verified'
				}
			],
			notes: 'Split from fo-finite-var — audit T4.1'
		}
	];
	nodes.push(...foFiniteVarNodes);

	// Split sol → keep sol (full SO) + add fragment nodes
	// All relations referencing sol are already quarantined.
	const solNode = nodes.find((n) => n.id === 'sol');
	if (solNode) {
		// Curate sol implementations: keep Foundation syntax/LK/Tarski,
		// cslib-frontier BoundedFormula, pre-855 syntax
		solNode.implementations = [
			{
				repo: 'Foundation',
				file: 'Foundation/SecondOrder/Syntax/Formula.lean',
				declaration: 'Semiformula',
				line: 16,
				status: 'verified'
			},
			{
				repo: 'Foundation',
				file: 'Foundation/SecondOrder/LK/Basic.lean',
				declaration: 'LK.Derivation',
				line: 53,
				status: 'verified'
			},
			{
				repo: 'Foundation',
				file: 'Foundation/SecondOrder/Tarski/Basic.lean',
				declaration: 'Tarski.Struc',
				line: 24,
				status: 'verified'
			},
			{
				repo: 'cslib-frontier',
				file: 'CslibFrontier/Logics/SecondOrder/Basic.lean',
				declaration: 'BoundedFormula',
				line: 78,
				status: 'verified'
			},
			{
				repo: 'Foundation-pre-855',
				file: 'Foundation/SecondOrder/Syntax/Formula.lean',
				declaration: 'Semiformula',
				line: 15,
				status: 'verified'
			}
		];
	}

	// Add SOL fragment nodes (audit T4.1)
	const solFragmentNodes: CatalogNode[] = [
		{
			id: 'eso',
			label: 'ESO',
			subtitle: 'Existential second-order logic',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Existential.lean',
					declaration: 'Sentence',
					line: 124,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		},
		{
			id: 'so-lfp',
			label: 'SO(LFP)',
			subtitle: 'Second-order logic with least fixed point',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/LeastFixedPoint.lean',
					declaration: 'BoundedFormula',
					line: 139,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		},
		{
			id: 'eso-horn',
			label: 'ESO-Horn',
			subtitle: 'Horn fragment of existential second-order logic',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Horn.lean',
					declaration: 'Sentence',
					line: 131,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		},
		{
			id: 'eso-krom',
			label: 'ESO-Krom',
			subtitle: 'Krom fragment of existential second-order logic',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Krom.lean',
					declaration: 'Sentence',
					line: 126,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		},
		{
			id: 'sigma1-k',
			label: 'Σ¹ₖ',
			subtitle: 'Second-order alternation hierarchy',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Alternation.lean',
					declaration: 'PrefixSentence',
					line: 83,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		}
	];
	nodes.push(...solFragmentNodes);

	// Split word-mso → keep word-mso (finite words) + add fragments
	// All relations referencing word-mso are already quarantined.
	const wordMsoNode = nodes.find((n) => n.id === 'word-mso');
	if (wordMsoNode) {
		// Remove Monadic.lean impl (it's about monadic ESO, not word MSO)
		wordMsoNode.implementations = [
			{
				repo: 'cslib-frontier',
				file: 'CslibFrontier/Logics/SecondOrder/WordMSO/Basic.lean',
				declaration: 'Formula',
				line: 76,
				status: 'verified'
			}
		];
	}

	// Add WordMSO fragment nodes (audit T4.1/T2.8)
	const wordMsoFragmentNodes: CatalogNode[] = [
		{
			id: 'finite-word-fo',
			label: 'FO[<]',
			subtitle: 'First-order logic over finite words with order',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/WordMSO/FirstOrder.lean',
					declaration: 'WordRel',
					line: 66,
					status: 'verified'
				}
			],
			notes: 'Split from word-mso — audit T4.1/T2.8'
		},
		{
			id: 'star-free',
			label: 'Star-free',
			subtitle: 'Star-free regular expressions over finite words',
			kind: 'logic',
			language: 'other',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Computability/Languages/StarFree.lean',
					declaration: 'StarFreeExpression',
					line: 73,
					status: 'verified'
				}
			],
			notes: 'Split from word-mso — audit T4.1/T2.8. McNaughton-Papert: FO[<] ↔ star-free'
		},
		{
			id: 's1s',
			label: 'S1S',
			subtitle: 'Monadic second-order theory of one successor (ω-words)',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/WordMSO/BuchiOmega.lean',
					declaration: 'OmegaDefinable',
					line: 520,
					status: 'verified'
				}
			],
			notes: 'Split from word-mso — audit T4.1/T2.8. S1S ↔ ω-regular'
		}
	];
	nodes.push(...wordMsoFragmentNodes);

	// ─────────────────────────────────────────────────────────────────────────
	// Linear logic batch: split cll, mll, mell (audit T4.1)
	// All relations referencing these nodes are already quarantined.
	// ill/ille/cll-neg are kept as-is (clean unity-only nodes with verified
	// translation relations zoo-3/13/14/15).
	// ─────────────────────────────────────────────────────────────────────────

	// Split cll → cll-cslib, cll-phase, cll-pre855, cll-unity-llk
	const cllIdx = nodes.findIndex((n) => n.id === 'cll');
	if (cllIdx >= 0) {
		nodes.splice(cllIdx, 1);
	}
	const cllNodes: CatalogNode[] = [
		{
			id: 'cll-cslib',
			label: 'CLL (cslib)',
			subtitle: 'Classical linear logic (cslib)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
					declaration: 'Proposition',
					line: 29,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
					declaration: 'Sequent',
					line: 169,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/CutElimination.lean',
					declaration: 'CutFreeProof',
					line: 20,
					status: 'verified'
				}
			],
			notes: 'Split from cll — audit T4.1'
		},
		{
			id: 'cll-phase',
			label: 'CLL Phase Semantics',
			subtitle: 'Phase semantics for classical linear logic (cslib)',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/PhaseSemantics/Basic.lean',
					declaration: 'PhaseSpace',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Split from cll — audit T4.1'
		},
		{
			id: 'cll-pre855',
			label: 'LL-FO (pre-855)',
			subtitle: 'First-order linear logic (Foundation-pre-855)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/LL/FirstOrder/Formula.lean',
					declaration: 'Semiformula',
					line: 16,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/LL/FirstOrder/Calculus.lean',
					declaration: 'Sequent',
					line: 14,
					status: 'verified'
				}
			],
			notes: 'Split from cll — audit T4.1. First-order LL₀/LK¹, distinct from propositional CLL'
		},
		{
			id: 'cll-unity-llk',
			label: 'CLL (unity LLK)',
			subtitle: 'Classical linear logic with LLK calculus (unity of logic)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					declaration: 'CLL.Formula',
					line: 144,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					declaration: 'LLK',
					line: 235,
					status: 'verified'
				}
			],
			notes: 'Split from cll — audit T4.1'
		}
	];
	nodes.push(...cllNodes);

	// Split mll → mll-cslib, mll-pre855, mll-goi
	const mllIdx = nodes.findIndex((n) => n.id === 'mll');
	if (mllIdx >= 0) {
		nodes.splice(mllIdx, 1);
	}
	const mllNodes: CatalogNode[] = [
		{
			id: 'mll-cslib',
			label: 'MLL (cslib)',
			subtitle: 'Multiplicative linear logic fragment of CLL (cslib)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
					declaration: 'Proposition.IsMLL',
					line: 37,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
					declaration: 'Proof.IsMLL',
					line: 100,
					status: 'verified'
				}
			],
			notes: 'Split from mll — audit T4.1. MLL as fragment of CLL'
		},
		{
			id: 'mll-pre855',
			label: 'MLL (pre-855)',
			subtitle: 'Multiplicative linear logic (Foundation-pre-855)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/MLL/Propositional.lean',
					declaration: 'Formula',
					line: 14,
					status: 'verified'
				}
			],
			notes: 'Split from mll — audit T4.1. Separate syntax/calculus'
		},
		{
			id: 'mll-goi',
			label: 'MLL GoI',
			subtitle: 'Geometry of interaction semantics for MLL (pre-855)',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/MLL/GoI.lean',
					declaration: 'Project',
					line: 24,
					status: 'verified'
				}
			],
			notes: 'Split from mll — audit T4.1. GoI semantics, not a logic'
		}
	];
	nodes.push(...mllNodes);

	// Fix mell: remove cslib impl (no dedicated MELL fragment per audit T1.1)
	const mellNode = nodes.find((n) => n.id === 'mell');
	if (mellNode) {
		mellNode.implementations = [
			{
				repo: 'Foundation-pre-855',
				file: 'Foundation/LinearLogic/MELL/Propositional.lean',
				declaration: 'Formula',
				line: 14,
				status: 'verified'
			}
		];
		mellNode.notes =
			'Only pre-855 has a dedicated MELL fragment. cslib has full CLL syntax only (audit T1.1).';
	}

	// ─────────────────────────────────────────────────────────────────────────
	// Many-valued / program-logic batch: split k3, lp-fde, hoare-wp (audit T4.1)
	// All relations referencing these nodes are already quarantined.
	// ─────────────────────────────────────────────────────────────────────────

	// Split k3 → k3-algebra, k3-matrix, k3-semantics, k3-signed, k3-nd, k3-sequent
	const k3Idx = nodes.findIndex((n) => n.id === 'k3');
	if (k3Idx >= 0) {
		nodes.splice(k3Idx, 1);
	}
	const k3Nodes: CatalogNode[] = [
		{
			id: 'k3-algebra',
			label: 'K3 (algebra)',
			subtitle: 'Strong Kleene three-valued algebra (cslib)',
			kind: 'semantics',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Kleene/Basic.lean',
					declaration: 'Value',
					line: 59,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		},
		{
			id: 'k3-matrix',
			label: 'K3 (matrix)',
			subtitle: 'Strong Kleene truth values / matrices (cslib-frontier)',
			kind: 'semantics',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Paraconsistent/TruthValue.lean',
					declaration: 'TruthValue',
					line: 73,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		},
		{
			id: 'k3-semantics',
			label: 'K3 (semantics)',
			subtitle: 'Strong Kleene formula semantics (manyvalued)',
			kind: 'semantics',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/Semantics.lean',
					declaration: 'Formula',
					line: 55,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1. Reuses cslib K3'
		},
		{
			id: 'k3-signed',
			label: 'K3 (signed)',
			subtitle: 'Signed formulas for strong Kleene (manyvalued)',
			kind: 'semantics',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/SignedFormula.lean',
					declaration: 'SignedFormula',
					line: 74,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		},
		{
			id: 'k3-nd',
			label: 'K3 (ND)',
			subtitle: 'Natural deduction for strong Kleene (manyvalued)',
			kind: 'calculus',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/NaturalDeduction/Basic.lean',
					declaration: 'Derivation',
					line: 93,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		},
		{
			id: 'k3-sequent',
			label: 'K3 (sequent)',
			subtitle: 'Sequent calculus for strong Kleene (manyvalued)',
			kind: 'calculus',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/SequentCalculus/Basic.lean',
					declaration: 'Derivation',
					line: 201,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		}
	];
	nodes.push(...k3Nodes);

	// Split lp-fde → fde, infinite-valued
	const lpFdeIdx = nodes.findIndex((n) => n.id === 'lp-fde');
	if (lpFdeIdx >= 0) {
		nodes.splice(lpFdeIdx, 1);
	}
	const lpFdeNodes: CatalogNode[] = [
		{
			id: 'fde',
			label: 'FDE',
			subtitle: 'First-degree entailment / Belnap-Dunn four-valued logic',
			kind: 'logic',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Paraconsistent/TruthValue.lean',
					declaration: 'TruthValue',
					line: 73,
					status: 'verified'
				}
			],
			notes: 'Split from lp-fde — audit T4.1'
		},
		{
			id: 'infinite-valued',
			label: 'Infinite-valued',
			subtitle: 'Infinite-valued paraconsistent logic (cslib-frontier)',
			kind: 'logic',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Paraconsistent/InfiniteValued.lean',
					declaration: 'Formula',
					line: 135,
					status: 'verified'
				}
			],
			notes: 'Split from lp-fde — audit T4.1'
		}
	];
	nodes.push(...lpFdeNodes);

	// Split hoare-wp → hoare, cost-hoare, wp-state-transition, program-wp
	const hoareWpIdx = nodes.findIndex((n) => n.id === 'hoare-wp');
	if (hoareWpIdx >= 0) {
		nodes.splice(hoareWpIdx, 1);
	}
	const hoareWpNodes: CatalogNode[] = [
		{
			id: 'hoare',
			label: 'Hoare logic',
			subtitle: 'Hoare triples for state transitions (cslib-frontier)',
			kind: 'calculus',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/Hoare.lean',
					declaration: 'Hoare',
					line: 51,
					status: 'verified'
				}
			],
			notes: 'Split from hoare-wp — audit T4.1'
		},
		{
			id: 'cost-hoare',
			label: 'Cost Hoare',
			subtitle: 'Cost-annotated Hoare logic (cslib-frontier)',
			kind: 'calculus',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/CostHoare.lean',
					declaration: 'StateTransitionSpec.CostHoare',
					line: 62,
					status: 'verified'
				}
			],
			notes: 'Split from hoare-wp — audit T4.1'
		},
		{
			id: 'wp-state-transition',
			label: 'WP (state transition)',
			subtitle: 'Weakest precondition for state transitions (cslib-frontier)',
			kind: 'calculus',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/WP.lean',
					declaration: 'wp',
					line: 55,
					status: 'verified'
				}
			],
			notes: 'Split from hoare-wp — audit T4.1'
		},
		{
			id: 'program-wp',
			label: 'Program WP',
			subtitle: 'Weakest precondition for imperative programs (cslib-frontier)',
			kind: 'calculus',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Computability/Program/WP.lean',
					declaration: 'WP',
					line: 54,
					status: 'verified'
				}
			],
			notes: 'Split from hoare-wp — audit T4.1'
		}
	];
	nodes.push(...hoareWpNodes);

	// ─────────────────────────────────────────────────────────────────────────
	// Modal batch: curate modal as Kₘ, add cube member nodes (audit T4.1)
	// zoo-31/32 (alc→modal, hml→modal) are verified specializations — keep
	// the 'modal' id pointing to multimodal Kₘ.
	// ─────────────────────────────────────────────────────────────────────────

	// Curate modal → multimodal Kₘ (cslib only)
	const modalNode = nodes.find((n) => n.id === 'modal');
	if (modalNode) {
		modalNode.label = 'Modal Kₘ';
		modalNode.subtitle = 'Multimodal propositional modal logic (cslib)';
		modalNode.implementations = [
			{
				repo: 'cslib',
				file: 'Cslib/Logics/Modal/Basic.lean',
				declaration: 'Proposition',
				line: 42,
				status: 'verified'
			},
			{
				repo: 'cslib',
				file: 'Cslib/Logics/Modal/Semantics.lean',
				declaration: 'Model',
				line: 21,
				status: 'verified'
			}
		];
		modalNode.notes = 'Multimodal Kₘ. ALC and HML are specializations (zoo-31/32).';
	}

	// Add modal cube member nodes (audit T4.1/T3.3)
	const modalCubeNodes: CatalogNode[] = [
		{
			id: 'modal-cube-k',
			label: 'K',
			subtitle: 'Minimal normal modal logic',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'K',
					line: 30,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-t',
			label: 'T',
			subtitle: 'Modal logic with reflexivity (T axiom)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'T',
					line: 34,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-b',
			label: 'B',
			subtitle: 'Modal logic with symmetry (B axiom)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'B',
					line: 38,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-d',
			label: 'D',
			subtitle: 'Modal logic with seriality (D axiom)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'D',
					line: 55,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-s4',
			label: 'S4',
			subtitle: 'Modal logic with reflexivity and transitivity',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'S4',
					line: 90,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1. GMT target for IPC'
		},
		{
			id: 'modal-cube-s5',
			label: 'S5',
			subtitle: 'Modal logic with equivalence relation',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					declaration: 'S5',
					line: 95,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		}
	];
	nodes.push(...modalCubeNodes);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (audit T1.2): set theories + second-order arithmetic
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes: CatalogNode[] = [
		// Set theories — Foundation
		{
			id: 'bst',
			label: 'BST',
			subtitle: 'Basic set theory (Foundation)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/SetTheory/BST/Basic.lean',
					declaration: 'BasicSetTheory',
					line: 40,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-bst'
		},
		{
			id: 'zermelo',
			label: 'Z',
			subtitle: 'Zermelo set theory (Foundation)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/SetTheory/Z/Basic.lean',
					declaration: 'Zermelo',
					line: 26,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-z-zc'
		},
		{
			id: 'zf',
			label: 'ZF',
			subtitle: 'Zermelo–Fraenkel set theory (Foundation)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/SetTheory/ZF/Basic.lean',
					declaration: 'ZermeloFraenkel',
					line: 18,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-zf-zfc'
		},
		{
			id: 'zfc',
			label: 'ZFC',
			subtitle: 'Zermelo–Fraenkel with Choice (Foundation)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/SetTheory/ZF/Basic.lean',
					declaration: 'ZermeloFraenkelChoice',
					line: 45,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-zf-zfc'
		},
		// Set theories — Foundation-pre-855
		{
			id: 'zermelo-pre855',
			label: 'Z (pre-855)',
			subtitle: 'Zermelo set theory (Foundation-pre-855)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/SetTheory/Basic/Axioms.lean',
					declaration: 'Zermelo',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — pre855-set-theories'
		},
		{
			id: 'zf-pre855',
			label: 'ZF (pre-855)',
			subtitle: 'Zermelo–Fraenkel set theory (Foundation-pre-855)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/SetTheory/Basic/Axioms.lean',
					declaration: 'ZermeloFraenkel',
					line: 96,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — pre855-set-theories'
		},
		// Second-order arithmetic — Foundation
		{
			id: 'z2',
			label: 'Z₂',
			subtitle: 'Second-order arithmetic (Foundation)',
			kind: 'theory',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/SecondOrder/Arithmetic/Z2.lean',
					declaration: 'Arithmetic',
					line: 20,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-z2-aca0. Notation 𝗭₂'
		},
		{
			id: 'aca0',
			label: 'ACA₀',
			subtitle: 'Arithmetical comprehension (Foundation)',
			kind: 'theory',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/SecondOrder/Arithmetic/ACA0.lean',
					declaration: 'ArithmeticalComprehensionAxiom',
					line: 17,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-z2-aca0. Notation 𝗔𝗖𝗔₀'
		}
	];
	nodes.push(...missingSystemNodes);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (part 2): semantics, relevance logic, proof systems
	// (audit T1.2)
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes2: CatalogNode[] = [
		// Denotational semantics
		{
			id: 'coherence-space',
			label: 'Coherence Spaces',
			subtitle: 'Coherence spaces and stable functions (pre-855)',
			kind: 'semantics',
			language: 'other',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Semantics/CoherenceSpace/Basic.lean',
					declaration: 'CoherenceSpace',
					line: 17,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — pre855-coherence-space'
		},
		{
			id: 'girard-quantale',
			label: 'Girard Quantale',
			subtitle: 'Girard quantales for linear logic (unity)',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/GirardQuantale.lean',
					declaration: 'CommQuantale',
					line: 45,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-girard-quantale'
		},
		{
			id: 'star-autonomous',
			label: '*-Autonomous',
			subtitle: '*-autonomous categories (unity)',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/StarAutonomous.lean',
					declaration: 'StarAutonomous',
					line: 49,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-star-autonomous'
		},
		// Relevance logic (unity)
		{
			id: 'relevance-r',
			label: 'R→',
			subtitle: "Church's implicational relevance logic (unity)",
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Church.lean',
					declaration: 'Relevance.Formula',
					line: 33,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-relevance-r'
		},
		{
			id: 'relevance-lr',
			label: 'LR→',
			subtitle: 'LR→ sequent calculus for relevance logic (unity)',
			kind: 'calculus',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Sequent.lean',
					declaration: 'LR',
					line: 43,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-relevance-lr'
		},
		{
			id: 'sugihara-matrix',
			label: 'Sugihara Matrix',
			subtitle: 'Three-element Sugihara matrix semantics (unity)',
			kind: 'semantics',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Sugihara.lean',
					declaration: 'sugiharaImp',
					line: 33,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-sugihara'
		},
		// Proof systems (cslib-frontier)
		{
			id: 'resolution',
			label: 'Resolution',
			subtitle: 'Resolution proof system for propositional logic',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Resolution.lean',
					declaration: 'Clause.resolvent',
					line: 66,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2/T4.1 — frontier proof systems'
		},
		{
			id: 'extended-frege',
			label: 'Extended Frege',
			subtitle: 'Extended Frege proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/ExtendedFrege.lean',
					declaration: 'IsProof',
					line: 95,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2/T4.1 — frontier proof systems'
		}
	];
	nodes.push(...missingSystemNodes2);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (part 3): process calculi, lambda calculi, languages
	// (audit T1.2)
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes3: CatalogNode[] = [
		// Process calculi (cslib)
		{
			id: 'ccs',
			label: 'CCS',
			subtitle: 'Calculus of Communicating Systems (cslib)',
			kind: 'calculus',
			language: 'process',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/CCS/Basic.lean',
					declaration: 'Process',
					line: 44,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-ccs'
		},
		{
			id: 'ski',
			label: 'SKI',
			subtitle: 'SKI combinatory logic (cslib)',
			kind: 'calculus',
			language: 'type-theory',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/CombinatoryLogic/Defs.lean',
					declaration: 'SKI',
					line: 44,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-ski'
		},
		// Lambda calculi (cslib)
		{
			id: 'untyped-lambda',
			label: 'Untyped λ',
			subtitle: 'Untyped lambda calculus (cslib)',
			kind: 'calculus',
			language: 'type-theory',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/Basic.lean',
					declaration: 'Term',
					line: 35,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-lambda-calculi'
		},
		{
			id: 'stlc',
			label: 'STLC',
			subtitle: 'Simply typed lambda calculus (cslib)',
			kind: 'calculus',
			language: 'type-theory',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean',
					declaration: 'Typing',
					line: 51,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-lambda-calculi'
		},
		// Type theory (cslib-frontier)
		{
			id: 'pts',
			label: 'PTS',
			subtitle: 'Pure type systems and lambda cube (cslib-frontier)',
			kind: 'calculus',
			language: 'type-theory',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/LambdaCalculus/PureTypeSystem/Syntax.lean',
					declaration: 'Term',
					line: 37,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-pts'
		},
		// Language semantics (cslib-frontier)
		{
			id: 'imp',
			label: 'IMP',
			subtitle: 'IMP imperative language semantics (cslib-frontier)',
			kind: 'semantics',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/Imp/Syntax.lean',
					declaration: 'Stmt',
					line: 79,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-imp'
		},
		{
			id: 'sql',
			label: 'SQL',
			subtitle: 'SQL expression semantics (cslib-frontier)',
			kind: 'semantics',
			language: 'other',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/SQL/Expr.lean',
					declaration: 'Expr',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-sql'
		}
	];
	nodes.push(...missingSystemNodes3);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (part 4): unity semantics, Foundation calculi, tooling
	// (audit T1.2)
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes4: CatalogNode[] = [
		// Unity semantics
		{
			id: 'okada',
			label: 'Okada Algebras',
			subtitle: 'Okada closed-set algebras (unity)',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/Okada.lean',
					declaration: 'Sys',
					line: 25,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-okada'
		},
		{
			id: 'thin-polycategory',
			label: 'Thin Polycategories',
			subtitle: 'Thin polycategories and coloured operads (unity)',
			kind: 'framework',
			language: 'other',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/Polycategory.lean',
					declaration: 'ThinPolycategory',
					line: 31,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-thin-polycategory'
		},
		// Foundation calculi
		{
			id: 'tait',
			label: 'Tait Calculus',
			subtitle: 'Tait-style classical propositional calculus (Foundation)',
			kind: 'calculus',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Boolean/Tait.lean',
					declaration: 'consistentTheory',
					line: 64,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-tait'
		},
		{
			id: 'dialectica',
			label: 'Dialectica',
			subtitle: 'Dialectica witnesses/counters (Foundation)',
			kind: 'semantics',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Dialectica/Basic.lean',
					declaration: 'Player',
					line: 17,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-dialectica'
		},
		{
			id: 'fol-interpretation',
			label: 'FO Interpretation',
			subtitle: 'Direct/mutual first-order interpretations (Foundation)',
			kind: 'framework',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/LK/Interpretation.lean',
					declaration: 'DirectTranslation',
					line: 15,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-fol-interpretation'
		},
		// Tooling
		{
			id: 'zoo-tooling',
			label: 'Zoo Tooling',
			subtitle: 'Arithmetic/provability zoo generation (Foundation)',
			kind: 'tool',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Zoo/Basic.lean',
					declaration: 'EdgeType',
					line: 23,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-zoo-tooling'
		}
	];
	nodes.push(...missingSystemNodes4);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (part 5): remaining cslib-frontier and cslib systems
	// (audit T1.2)
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes5: CatalogNode[] = [
		{
			id: 'partial-combinatory-algebra',
			label: 'PCA',
			subtitle: 'Partial combinatory algebras and Kleene first models (cslib-frontier)',
			kind: 'semantics',
			language: 'type-theory',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/CombinatoryLogic/PartialCombinatoryAlgebra.lean',
					declaration: 'PartialCombinatoryAlgebra',
					line: 100,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-combinatory-pca'
		},
		{
			id: 'probabilistic-oracle',
			label: 'Oracle Comp',
			subtitle: 'Typed oracle computations and semantics (cslib-frontier)',
			kind: 'semantics',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/Probabilistic/OracleComp.lean',
					declaration: 'OracleComp',
					line: 77,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-probabilistic-oracle'
		},
		{
			id: 'term-rewriting',
			label: 'Term Rewriting',
			subtitle: 'Term rewriting and critical pairs (cslib-frontier)',
			kind: 'framework',
			language: 'other',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Foundations/TermRewriting/CriticalPair.lean',
					declaration: 'Rule',
					line: 77,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-rewriting-model-theory'
		},
		{
			id: 'stateful-processes',
			label: 'Stateful Processes',
			subtitle: 'Stateful processes and LTS (cslib)',
			kind: 'semantics',
			language: 'process',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/StatefulProcesses/Basic.lean',
					declaration: 'Process',
					line: 72,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-stateful-processes'
		}
	];
	nodes.push(...missingSystemNodes5);

	// ─────────────────────────────────────────────────────────────────────────
	// Missing systems batch (part 6): remaining proof systems and frameworks
	// (audit T1.2)
	// ─────────────────────────────────────────────────────────────────────────

	const missingSystemNodes6: CatalogNode[] = [
		{
			id: 'sazonov',
			label: 'Sazonov',
			subtitle: 'Sazonov universal theory of finite words (cslib-frontier)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/BoundedArithmetic/Sazonov.lean',
					declaration: 'language',
					line: 75,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-sazonov'
		},
		{
			id: 'line-proof',
			label: 'Line Proofs',
			subtitle: 'Generic line proof framework (cslib-frontier)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/LineProof.lean',
					declaration: 'LineProof',
					line: 79,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-line-proof'
		},
		{
			id: 'parity-system',
			label: 'Parity System',
			subtitle: 'Parity equations and derivations (cslib-frontier)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/ParitySystem.lean',
					declaration: 'ParitySystem',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-parity-system'
		},
		{
			id: 'stabbing-planes',
			label: 'Stabbing Planes',
			subtitle: 'Stabbing planes proof system (cslib-frontier)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/StabbingPlanes.lean',
					declaration: 'Tree',
					line: 136,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-stabbing-planes'
		},
		{
			id: 'choreography',
			label: 'Choreography',
			subtitle: 'Choreography process model (cslib)',
			kind: 'semantics',
			language: 'process',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Languages/Mech/Choreography/Basic.lean',
					declaration: 'Choreography',
					line: 63,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-choreography'
		},
		{
			id: 'inference-framework',
			label: 'Inference Systems',
			subtitle: 'Generic inference systems framework (cslib)',
			kind: 'framework',
			language: 'other',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Foundations/Logic/InferenceSystem/Defs.lean',
					declaration: 'InferenceSystem',
					line: 31,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-inference-framework'
		},
		{
			id: 'separation-replacement',
			label: 'Separation & Replacement',
			subtitle: 'Set theory axiom schemata (Foundation)',
			kind: 'theory',
			language: 'set-theory',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/SetTheory/Schemata.lean',
					declaration: 'Separation',
					line: 31,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-sep-repl'
		}
	];
	nodes.push(...missingSystemNodes6);

	const relations: CatalogRelation[] = base.relations.map((rel) => {
		// 1. Quarantine
		const q = quarantineMap.get(rel.id);
		if (q) {
			return {
				...rel,
				status: 'rejected',
				note: `QUARANTINED: ${q.reason} (audit: ${q.auditRef})`
			};
		}

		// 2. Reclassify kind (strength → non-strength)
		const reclass = RECLASSIFY_KIND[rel.id];
		if (reclass) {
			const evidence = evidenceMap.get(rel.id) ?? [];
			return {
				...rel,
				kind: reclass.kind as CatalogRelation['kind'],
				// Move from weaker/stronger to from/to
				weaker: undefined,
				stronger: undefined,
				from: rel.weaker ?? rel.from,
				to: rel.stronger ?? rel.to,
				status: evidence.length > 0 ? 'verified' : 'unverified',
				evidence,
				note: reclass.note
			};
		}

		// 3. Downgrade strict → non-strict
		if (DOWNGRADE_TO_NON_STRICT.has(rel.id) && rel.kind === 'strictly-weaker-than') {
			const evidence = evidenceMap.get(rel.id) ?? [];
			return {
				...rel,
				kind: 'weaker-than',
				status: evidence.length > 0 ? 'verified' : 'unverified',
				evidence,
				note: `${rel.note ?? ''} [DOWNGRADED: only non-strict inclusion proved — audit T3.2]`
			};
		}

		// 4. Attach evidence
		const evidence = evidenceMap.get(rel.id);
		if (evidence && evidence.length > 0) {
			return {
				...rel,
				status: 'verified',
				evidence
			};
		}

		return rel;
	});

	return {
		...base,
		nodes,
		relations
	};
}

const catalog = applyCorrections(baseCatalog);

export default catalog;

// ─────────────────────────────────────────────────────────────────────────────
// Summary
// ─────────────────────────────────────────────────────────────────────────────

const rejectedCount = catalog.relations.filter((r) => r.status === 'rejected').length;
const verifiedCount = catalog.relations.filter((r) => r.status === 'verified').length;
const unverifiedCount = catalog.relations.filter((r) => r.status === 'unverified').length;

console.log(`[catalog] ${catalog.nodes.length} nodes, ${catalog.relations.length} relations`);
console.log(
	`[catalog] verified=${verifiedCount} unverified=${unverifiedCount} rejected=${rejectedCount}`
);
