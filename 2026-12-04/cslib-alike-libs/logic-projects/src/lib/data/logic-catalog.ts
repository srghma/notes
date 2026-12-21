// Hand-maintained logic catalog. Single source of truth.
// Generated from the merged base + corrections. Do not edit manually without
// understanding the full dependency graph.
import type { LogicCatalog } from './types';

export const catalog: LogicCatalog = {
	schemaVersion: 1,
	nodes: [
		{
			id: 'arith:𝗕𝚺0',
			label: 'BΣ₀',
			subtitle: 'Bounded Σ₀ collection (≊ BΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 147,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗕𝚺₁',
			label: 'BΣ₁',
			subtitle: 'Σ₁ collection scheme over IΣ₀',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 147,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗕𝚺2',
			label: 'BΣ₂',
			subtitle: 'Σ₂ collection scheme',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 147,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗕𝚷1',
			label: 'BΠ₁',
			subtitle: 'Π₁ collection scheme (≊ BΣ₂)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 153,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺2',
			label: 'IΣ₂',
			subtitle: 'Σ₂ induction',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 61,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 37,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗕𝚷0',
			label: 'BΠ₀',
			subtitle: 'Bounded Π₀ collection (≊ BΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 153,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺₁',
			label: 'IΣ₁',
			subtitle: 'Σ₁ induction (base theory for Gödel G2 & Solovay)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 61,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 37,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗘𝗔',
			label: 'EA',
			subtitle: 'Elementary Arithmetic (IΣ₀ + exp totality)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
					line: 25,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗘𝗤 ℒₒᵣ',
			label: 'EQ ℒₒᵣ',
			subtitle: 'Pure equality theory in arithmetic language ℒₒᵣ',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Syntax/Classical/Eq.lean',
					line: 60,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Basic/Eq.lean',
					line: 52,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗥₀',
			label: 'R₀',
			subtitle: 'Weakest arithmetic theory R₀ (without full bounded-quantifier axiom)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
					line: 28,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
					line: 15,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: 'literature-only',
			notes:
				'Foundation/Zoo/arithmetic.json. essentiallyUndecidable proved (R0/Undecidability.lean:64). G1 applies in the literature (consistent r.e. theory interpreting Q; Gödel 1931), but the Lean incomplete theorem additionally needs [T.Δ₁] and [SoundOnHierarchy 𝚺 1] instances not provided for R₀ — beam check found no instance, which is not evidence that G1 does not apply.'
		},
		{
			id: 'arith:𝗜𝗢𝗽𝗲𝗻',
			label: 'IOpen',
			subtitle: 'Open (quantifier-free) induction over PA⁻',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 52,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 29,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺₀',
			label: 'IΣ₀',
			subtitle: 'Bounded induction for Σ₀ (Δ₀) formulas',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 61,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 37,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚫 2',
			label: 'IΔ₂',
			subtitle: 'Induction for Δ₂ predicates',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
					line: 29,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚫₀',
			label: 'IΔ₀',
			subtitle: 'Bounded induction for Δ₀ formulas (≊ IΣ₀)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
					line: 29,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚫₁',
			label: 'IΔ₁',
			subtitle: 'Induction for Δ₁-provable predicates',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
					line: 29,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚷2',
			label: 'IΠ₂',
			subtitle: 'Π₂ induction (≊ IΣ₂)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 69,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 43,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗣𝗔',
			label: 'PA',
			subtitle: 'Full First-Order Peano Arithmetic',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 99,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 53,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'pl-pa-ta',
			label: 'PL(PA, TA)',
			subtitle: 'Relative provability logic of TA over PA',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 59,
					status: 'verified',
					note: 'PL(PA,TA) ≊ S'
				}
			],
			notes: 'Theory pair for relative provability logic'
		},
		{
			id: 'pl-pa-pa-con',
			label: 'PL(PA, PA+Con)',
			subtitle: 'Relative provability logic of PA+Con over PA',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 56,
					status: 'verified',
					note: 'PL(PA,PA+Con) ≊ GLα{0}'
				}
			],
			notes: 'Theory pair for relative provability logic'
		},
		{
			id: 'pl-pa-pa-incon',
			label: 'PL(PA, PA+Incon)',
			subtitle: 'Relative provability logic of PA+Incon over PA',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 34,
					status: 'verified',
					note: 'PL(PA∪Incon PA) ≊ GL+□⊥1'
				}
			],
			notes: 'Theory pair for relative provability logic'
		},
		{
			id: 'pl-isigma1-con',
			label: 'PL(IΣ₁, IΣ₁+Conω)',
			subtitle: 'Relative provability logic of IΣ₁+Conω over IΣ₁',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 62,
					status: 'verified',
					note: 'PL(IΣ₁, IΣ₁+Conω) ≊ A'
				}
			],
			notes: 'Theory pair for relative provability logic'
		},
		{
			id: 'pl-isigma1-rfn',
			label: 'PL(IΣ₁, IΣ₁+RfnΣ₁)',
			subtitle: 'Relative provability logic of IΣ₁+RfnΣ₁ over IΣ₁',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 68,
					status: 'verified',
					note: 'PL(IΣ₁, IΣ₁+RfnΣ₁) ≊ D'
				}
			],
			notes: 'Theory pair for relative provability logic'
		},
		{
			id: 'arith:𝗜𝚺⁺₀',
			label: 'IΣ⁺₀',
			subtitle: 'Broad Σ₀ induction (≊ IΣ₀)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 83,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺₀ ∪ 𝝮₁',
			label: 'IΣ₀ + Ω₁',
			subtitle: 'Bounded arithmetic with smash function ω₁ (polynomial growth)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 42,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 33,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝝮₁',
			label: 'Ω₁',
			subtitle: 'Omega-1 axiom: ∀x ∃y (y = x^(log x)) — smash function',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 24,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 16,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚷₁',
			label: 'IΠ₁',
			subtitle: 'Π₁ induction (≊ IΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 69,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 43,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺⁺₁',
			label: 'IΣ⁺₁',
			subtitle: 'Broad Σ₁ induction (≊ IΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 83,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁',
			label: 'IΣ₁ + Con(IΣ₁)',
			subtitle: 'IΣ₁ extended with its own consistency sentence',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
					line: 64,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Incon 𝗜𝚺₁',
			label: 'IΣ₁ + ¬Con(IΣ₁)',
			subtitle: 'IΣ₁ extended with its own inconsistency sentence (ω-inconsistent)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
					line: 66,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗧𝗔',
			label: 'TA',
			subtitle: 'True Arithmetic Th(ℕ) (complete non-axiomatizable theory)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/TA/Basic.lean',
					line: 8,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/TA/Basic.lean',
					line: 8,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗟𝚷1',
			label: 'LΠ₁',
			subtitle: 'Π₁ least-number principle (≊ IΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 119,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗟𝚺1',
			label: 'LΣ₁',
			subtitle: 'Σ₁ least-number principle (≊ IΣ₁)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 115,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗟𝚺2',
			label: 'LΣ₂',
			subtitle: 'Σ₂ least-number principle (≊ IΣ₂)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 115,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔',
			label: 'PA + Con(PA)',
			subtitle: 'PA extended with Con(PA)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
					line: 64,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔',
			label: 'PA + ¬Con(PA)',
			subtitle: 'PA extended with ¬Con(PA) (consistent by Gödel G2)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
					line: 66,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔)',
			label: 'PA + Con(PA) + ¬Con(PA+Con)',
			subtitle: 'Iterated consistency + inconsistency extension of PA',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Consistency.lean',
					line: 64,
					status: 'verified',
					note: 'Iterated Con/Incon extension, built from Con and Incon abbreviations'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗣𝗔⁻',
			label: 'PA⁻',
			subtitle: 'Peano Minus (non-negative discrete ordered semiring)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
					line: 57,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
					line: 35,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗤',
			label: 'Q',
			subtitle: 'Robinson Arithmetic Q (finitely axiomatized, G1 holds)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Q/Basic.lean',
					line: 35,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Arithmetic/Q/Basic.lean',
					line: 15,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'arith:𝗥',
			label: 'R',
			subtitle: 'Tarski–Mostowski–Robinson essentially undecidable arithmetic R',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
					line: 31,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true,
			notes: 'Foundation/Zoo/arithmetic.json'
		},
		{
			id: 'mpc',
			label: 'MPC / ML',
			subtitle: 'Minimal Propositional Logic (LJᵐ, no ex falso)',
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Entailment/Minimal.lean',
					line: 13,
					status: 'verified',
					note: 'Minimal propositional entailment axioms without EFQ'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Hilbert/Basic.lean',
					line: 13,
					status: 'verified',
					note: 'Hilbert system instantiated for minimal logic'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Entailment/Minimal.lean',
					line: 14,
					status: 'verified',
					note: 'Minimal propositional entailment axioms without EFQ'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Hilbert/Basic.lean',
					line: 13,
					status: 'verified',
					note: 'Hilbert system instantiated for minimal logic'
				}
			]
		},
		{
			id: 'ipc',
			label: 'IPC / LJ',
			subtitle: 'Intuitionistic Propositional Logic',
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Entailment/Int.lean',
					line: 64,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Heyting/Semantics.lean',
					line: 43,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Dialectica/Basic.lean',
					line: 40,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Propositional/Defs.lean',
					line: 91,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
					line: 93,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
					line: 188,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
					line: 47,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Entailment/Int.lean',
					line: 71,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Heyting/Semantics.lean',
					line: 40,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Dialectica/Basic.lean',
					line: 38,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 59,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 92,
					status: 'verified'
				}
			]
		},
		{
			id: 'ile',
			label: 'ILᵉ (INC)',
			subtitle: 'Extended Intuitionistic Logic (conservative over MPC)',
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 152,
					status: 'verified',
					note: 'Extended intuitionistic formulas'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 334,
					status: 'verified',
					note: 'Extended intuitionistic calculus INC'
				}
			],
			notes: 'Unity of Logic Diagram'
		},
		{
			id: 'cpc',
			label: 'CPC / LK',
			subtitle: 'Classical Propositional Logic',
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'CSwL',
					file: 'CSwL/Logic/PL.lean',
					line: 53,
					status: 'pedagogical'
				},
				{
					repo: 'CSwL',
					file: 'CSwL/Logic/Proof.lean',
					line: 56,
					status: 'pedagogical'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Formula/Basic.lean',
					line: 13,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Entailment/Cl.lean',
					line: 11,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Hilbert/Basic.lean',
					line: 35,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/LK/Basic.lean',
					line: 12,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Boolean/Tait.lean',
					line: 64,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Propositional/Defs.lean',
					line: 43,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Propositional/NaturalDeduction/Basic.lean',
					line: 93,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Semantics.lean',
					line: 47,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/CNF.lean',
					line: 67,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/DNF.lean',
					line: 50,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Formula/Basic.lean',
					line: 13,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Entailment/Cl.lean',
					line: 11,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Hilbert/Basic.lean',
					line: 35,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/Propositional/Boolean/Tait.lean',
					line: 64,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 40,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 57,
					status: 'verified'
				}
			]
		},
		{
			id: 'qbf',
			label: 'QBF',
			subtitle: 'Quantified Boolean Formulas (PSPACE-complete)',
			kind: 'logic',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/QBF.lean',
					line: 76,
					status: 'verified',
					note: 'Quantified Boolean formula AST & Boolean semantics'
				}
			]
		},
		{
			id: 'boolean-clones',
			label: 'Boolean Clones',
			subtitle: "Post's Lattice of Boolean functional clones",
			kind: 'framework',
			language: 'other',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/BooleanClone/Basic.lean',
					line: 41,
					status: 'verified',
					note: "Boolean clone closed under projection and composition (Post's lattice)"
				}
			]
		},
		{
			id: 'polymorphism',
			label: 'Polymorphisms',
			subtitle: 'Relational polymorphisms & symmetric CSP algebras',
			kind: 'framework',
			language: 'other',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Polymorphism.lean',
					line: 50,
					status: 'verified',
					note: 'Operation preserving a relation R (CSP polymorphism)'
				}
			]
		},
		{
			id: 'ill',
			label: 'ILL / LLJ',
			subtitle: 'Intuitionistic Linear Logic',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 79,
					status: 'verified',
					note: 'Intuitionistic linear logic formulas'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 131,
					status: 'verified',
					note: 'Intuitionistic linear sequent calculus LLJ'
				}
			]
		},
		{
			id: 'ille',
			label: 'ILLᵉ (ρ / ι)',
			subtitle: 'Extended Intuitionistic Linear Logic (ILC / ILC_ι)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 99,
					status: 'verified',
					note: 'Extended intuitionistic linear formulas'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 168,
					status: 'verified',
					note: 'Extended intuitionistic linear calculus ILC (false=ρ, true=ι)'
				}
			],
			notes: 'Unity of Logic Diagram'
		},
		{
			id: 'il-ljm',
			label: 'LJᵐ (IL.LJm)',
			subtitle: 'Minimal logic LJ without right weakening (unity)',
			kind: 'calculus',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/Heyting.lean',
					line: 92,
					status: 'verified',
					note: 'Minimal logic LJᵐ — LJ without right weakening'
				}
			],
			notes: 'Added from audit — unity minimal logic'
		},
		{
			id: 'inc',
			label: 'INC',
			subtitle: 'Intuitionistic Linear Calculus for ILᵉ (unity)',
			kind: 'calculus',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 334,
					status: 'verified',
					note: 'INC sequent calculus for ILᵉ'
				}
			],
			notes: 'Added from audit — unity INC calculus'
		},
		{
			id: 'cll-neg',
			label: 'CLL⁻ (CLC)',
			subtitle: 'Classical Linear Logic without Polarities',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Formulas.lean',
					line: 175,
					status: 'verified',
					note: 'Unpolarized classical linear formulas'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 382,
					status: 'verified',
					note: 'Unpolarized classical linear calculus CLC'
				}
			],
			notes: 'Unity of Logic Diagram'
		},
		{
			id: 'mell',
			label: 'MELL',
			subtitle: 'Multiplicative Exponential Linear Logic (+ !, ?)',
			kind: 'logic',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/MELL/Propositional.lean',
					line: 14,
					status: 'verified'
				}
			],
			notes:
				'Only pre-855 has a dedicated MELL fragment. cslib has full CLL syntax only (audit T1.1).'
		},
		{
			id: 'hml',
			label: 'HML',
			subtitle: 'Hennessy–Milner Logic (action-indexed modalities over LTS)',
			kind: 'logic',
			language: 'modal',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/HML/Basic.lean',
					line: 59,
					status: 'verified',
					note: 'Action-indexed modal formulas over LTS labels'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/HML/Basic.lean',
					line: 62,
					status: 'verified',
					note: 'LTS-backed model & bisimilarity characterization'
				}
			]
		},
		{
			id: 'btl',
			label: 'BTL (Tense)',
			subtitle: 'Basic Temporal Logic with future & past modalities',
			kind: 'logic',
			language: 'modal',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/BTL/Basic.lean',
					line: 35,
					status: 'verified',
					note: 'Future (F) and past (P) temporal modality index'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/BTL/Basic.lean',
					line: 48,
					status: 'verified',
					note: 'Tense logic formulas embedded into Modal.Proposition'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/BTL/Basic.lean',
					line: 64,
					status: 'verified',
					note: 'Bidirectional temporal frame & Kripke translation'
				}
			]
		},
		{
			id: 'ltl',
			label: 'LTL',
			subtitle: 'Linear Temporal Logic on ω-traces (≡ FO[<] on ω)',
			kind: 'logic',
			language: 'temporal',
			family: 'temporal-process',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Temporal/LTLToBuchiAndSatisfiability.lean',
					line: 53,
					status: 'verified',
					note: 'LTL syntax, trace semantics, Büchi compilation & satisfiability'
				}
			]
		},
		{
			id: 'alc',
			label: 'ALC',
			subtitle: 'Description Logic ALC (syntactic variant of K_m)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'alc',
					file: 'Alc/Basic.lean',
					line: 47,
					status: 'verified',
					note: 'ALC concept expressions encoded as Modal.Proposition'
				},
				{
					repo: 'alc',
					file: 'Alc/Basic.lean',
					line: 50,
					status: 'verified',
					note: 'Domain, concept extensions, and role relations'
				},
				{
					repo: 'alc',
					file: 'Alc/Basic.lean',
					line: 94,
					status: 'verified',
					note: 'Terminological subsumption & equivalence axioms'
				}
			]
		},
		{
			id: 'prov:GL',
			label: 'GL',
			subtitle: 'Gödel–Löb provability logic (≊ PL(PA))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/GL/Basic.lean',
					line: 17,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:GLPlusBoxBot1',
			label: 'GL + □⊥',
			subtitle: 'GL + inconsistency axiom (≊ PL(PA + ¬Con(PA)))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/GLPlusBoxBot/Basic.lean',
					line: 26,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:GLAlpha0',
			label: 'GLα {0}',
			subtitle: 'GL + ¬□⊥ (≊ PL(PA, PA + Con(PA)))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/GLAlpha/Basic.lean',
					line: 20,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:A',
			label: 'A (Artemov)',
			subtitle: 'GL + {¬□ⁿ⊥} (≊ PL(PA, PA + Con_ω(PA)))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/A/Basic.lean',
					line: 27,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:D',
			label: 'D (provability)',
			subtitle: 'Dzhaparidze logic (≊ PL(PA, PA + Rfn_Σ₁(PA)))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/D/Basic.lean',
					line: 20,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:S',
			label: 'S (Solovay)',
			subtitle: 'GL + □A → A (≊ PL(PA, TA))',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/S/Basic.lean',
					line: 23,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'prov:Grz',
			label: 'Grz',
			subtitle: 'Grzegorczyk reflexive provability logic (S4 + Grz)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Grz/Basic.lean',
					line: 16,
					status: 'verified'
				}
			],
			notes: 'Foundation/Zoo/provability_logic.typ'
		},
		{
			id: 'ifol',
			label: 'IFOL / LJ',
			subtitle: 'Intuitionistic First-Order Logic (HA triggers G1/G2)',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Syntax/Intuitionistic/Formula.lean',
					line: 20,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/LJ/Basic.lean',
					line: 46,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
					line: 295,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Intuitionistic/Formula.lean',
					line: 18,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Intuitionistic/Deduction.lean',
					line: 41,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Kripke/Intuitionistic.lean',
					line: 262,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true
		},
		{
			id: 'fol-classical',
			label: 'FOL (Classical)',
			subtitle: 'Classical First-Order Logic (complete; with Q/PA triggers G1/G2)',
			kind: 'logic',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'CSwL',
					file: 'CSwL/Logic/FOL.lean',
					line: 45,
					status: 'pedagogical'
				},
				{
					repo: 'CSwL',
					file: 'CSwL/ModelChecking.lean',
					line: 101,
					status: 'pedagogical'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Syntax/Classical/Formula.lean',
					line: 28,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/LK/Basic.lean',
					line: 60,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Tarski/Model.lean',
					line: 15,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Kripke/Classical.lean',
					line: 21,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Basic/Syntax/Formula.lean',
					line: 24,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Basic/Calculus.lean',
					line: 55,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Basic/Model.lean',
					line: 12,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/FirstOrder/Kripke/WeakForcing.lean',
					line: 20,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Basic.lean',
					line: 93,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/EhrenfeuchtFraisse/Basic.lean',
					line: 87,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Locality/Gaifman.lean',
					line: 83,
					status: 'verified'
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Trakhtenbrot/Sentence.lean',
					line: 107,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true
		},
		{
			id: 'word-mso',
			label: 'WordMSO',
			subtitle: 'Monadic Second-Order Logic on finite words (Büchi–Elgot)',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/WordMSO/Basic.lean',
					line: 76,
					status: 'verified'
				}
			]
		},
		{
			id: 'tree-mso',
			label: 'TreeMSO',
			subtitle: 'Monadic Second-Order Logic on finite trees',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/TreeMSO/Basic.lean',
					line: 77,
					status: 'verified',
					note: 'MSO over finite trees & tree-automata compilation'
				}
			]
		},
		{
			id: 's2s',
			label: 'S2S',
			subtitle: "Monadic SO on infinite binary trees (Rabin's theorem)",
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/S2S.lean',
					line: 99,
					status: 'verified',
					note: "Monadic SO over infinite binary trees + Rabin's decidability theorem"
				}
			]
		},
		{
			id: 'sol-foundation',
			label: 'SOL (Foundation)',
			subtitle: 'Second-Order Logic (full semantics)',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/SecondOrder/Syntax/Formula.lean',
					line: 16,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/SecondOrder/LK/Basic.lean',
					line: 53,
					status: 'verified'
				},
				{
					repo: 'Foundation',
					file: 'Foundation/SecondOrder/Tarski/Basic.lean',
					line: 24,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/SecondOrder/Syntax/Formula.lean',
					line: 15,
					status: 'verified'
				}
			],
			essentiallyUndecidable: true
		},
		{
			id: 'sol-frontier',
			label: 'SOL (cslib-frontier)',
			subtitle: 'Second-Order Logic (cslib-frontier formalization)',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Basic.lean',
					line: 78,
					status: 'verified'
				}
			]
		},
		{
			id: 'sol-pre855',
			label: 'SOL (pre-855)',
			subtitle: 'Second-Order Logic (Foundation pre-855 snapshot)',
			kind: 'logic',
			language: 'second-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/SecondOrder/Syntax/Formula.lean',
					line: 15,
					status: 'verified'
				}
			]
		},
		{
			id: 'hol-cswl-sttt',
			label: 'HOL (CSwL STT)',
			subtitle: 'Higher-Order Logic / Simple Type Theory (pedagogical)',
			kind: 'pedagogical',
			language: 'higher-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'CSwL',
					file: 'CSwL/Logic/HOL.lean',
					line: 118,
					status: 'pedagogical',
					note: 'Verso pedagogical STT snippet; not a compiled cross-library HOL bridge'
				}
			],
			notes:
				'Audit T4.1: pedagogical HOL node; Verso documentation snippet, not a compiled Lean implementation.'
		},
		{
			id: 'cx-p',
			label: 'P',
			subtitle: 'Polynomial-time complexity class',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/LeastFixedPoint.lean',
					line: 68,
					status: 'verified',
					note: 'FO(LFP) captures P on ordered finite structures (Immerman–Vardi)'
				}
			],
			notes: 'Descriptive complexity class'
		},
		{
			id: 'cx-np',
			label: 'NP',
			subtitle: 'Nondeterministic polynomial-time complexity class',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Basic.lean',
					line: 78,
					status: 'verified',
					note: 'ESO captures NP (Fagin)'
				}
			],
			notes: 'Descriptive complexity class'
		},
		{
			id: 'cx-pspace',
			label: 'PSPACE',
			subtitle: 'Polynomial-space complexity class',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [],
			notes: 'Descriptive complexity class — FO(PFP) captures PSPACE'
		},
		{
			id: 'cx-nl',
			label: 'NL',
			subtitle: 'Nondeterministic log-space complexity class',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [],
			notes: 'Descriptive complexity class — FO(TC) captures NL'
		},
		{
			id: 'cx-l',
			label: 'L',
			subtitle: 'Log-space complexity class',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [],
			notes: 'Descriptive complexity class — FO(DTC) captures L'
		},
		{
			id: 'cx-ph',
			label: 'PH',
			subtitle: 'Polynomial hierarchy',
			kind: 'framework',
			language: 'description',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [],
			notes: 'Descriptive complexity class — Σ¹ₖ captures level k of PH'
		},
		{
			id: 'bounded-arith-vpv',
			label: 'VPV',
			subtitle: 'Cook–Nguyen two-sorted bounded arithmetic (P-time reasoning)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/BoundedArithmetic/VPV.lean',
					line: 500,
					status: 'verified',
					note: 'VPVModel encodes Cook–Nguyen’s two-sorted universal bounded arithmetic theory'
				}
			],
			essentiallyUndecidable: true,
			g1Applicable: true
		},
		{
			id: 'real-polynomial',
			label: 'Polynomial Terms over ℝ',
			subtitle: 'Polynomial arithmetic terms over the reals',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
					line: 45,
					status: 'verified',
					note: 'Polynomial/arithmetic terms over the reals'
				}
			]
		},
		{
			id: 'real-etr',
			label: 'ETR (Existential Theory of Reals)',
			subtitle: 'Existential first-order theory of (ℝ, +, ·, <)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
					line: 63,
					status: 'verified',
					note: 'Existential formulas & solution sets over ℝ'
				}
			]
		},
		{
			id: 'real-fo',
			label: 'Full FO Theory of ℝ',
			subtitle: 'Full first-order theory of (ℝ, +, ·, <) (decidable)',
			kind: 'theory',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
					line: 63,
					status: 'verified',
					note: 'Full first-order real arithmetic formulas'
				}
			]
		},
		{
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
					line: 24,
					status: 'verified'
				}
			],
			notes: 'Added in provability/modal batch — audit T1.1'
		},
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
					line: 191,
					status: 'verified',
					note: 'FO(DTC) reuses FO(TC) syntax with DTC.interpretation'
				}
			],
			notes: 'Split from fo-lfp-tc — audit T4.1'
		},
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
					line: 102,
					status: 'verified'
				}
			],
			notes: 'Split from fo-finite-var — audit T4.1'
		},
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
					line: 83,
					status: 'verified'
				}
			],
			notes: 'Split from sol — audit T4.1/T2.8'
		},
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
					line: 520,
					status: 'verified'
				}
			],
			notes: 'Split from word-mso — audit T4.1/T2.8. S1S ↔ ω-regular'
		},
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
					line: 29,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/Basic.lean',
					line: 169,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/CutElimination.lean',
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
					line: 16,
					status: 'verified'
				},
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/LL/FirstOrder/Calculus.lean',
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
					line: 144,
					status: 'verified'
				},
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Calculi.lean',
					line: 235,
					status: 'verified'
				}
			],
			notes: 'Split from cll — audit T4.1'
		},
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
					line: 37,
					status: 'verified'
				},
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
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
					line: 24,
					status: 'verified'
				}
			],
			notes: 'Split from mll — audit T4.1. GoI semantics, not a logic'
		},
		{
			id: 'goi',
			label: 'GoI',
			subtitle: 'Geometry of Interaction — general construction',
			kind: 'semantics',
			language: 'linear',
			family: 'linear',
			cluster: 'propositional-linear',
			implementations: [],
			noLeanImplementation: true,
			notes: 'General GoI construction; mll-goi is the pre-855 MLL instance (audit T4.1 follow-up).'
		},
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
			kind: 'logic',
			language: 'many-valued',
			family: 'many-valued',
			cluster: 'temporal-manyvalued',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Paraconsistent/TruthValue.lean',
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
					line: 201,
					status: 'verified'
				}
			],
			notes: 'Split from k3 — audit T4.1'
		},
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
					line: 135,
					status: 'verified'
				}
			],
			notes: 'Split from lp-fde — audit T4.1'
		},
		{
			id: 'hoare',
			label: 'Hoare logic',
			subtitle: 'Hoare triples for state transitions (cslib-frontier)',
			kind: 'calculus',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/Hoare.lean',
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
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/CostHoare.lean',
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
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/DataStructure/StateTransition/WP.lean',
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
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Computability/Program/WP.lean',
					line: 54,
					status: 'verified'
				}
			],
			notes: 'Split from hoare-wp — audit T4.1'
		},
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
					line: 30,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-mk',
			label: 'Kₘ',
			subtitle: 'Minimal multimodal normal modal logic (indexed modalities)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [],
			noLeanImplementation: true,
			notes:
				'Multimodal K is not formalized in the unimodal cslib cube; ALC/HML/BTL specialize to it (audit T4.1 follow-up).'
		},
		{
			id: 'modal-cube-k4',
			label: 'K4',
			subtitle: 'Modal logic with transitivity (4 axiom: □A → □□A)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 42,
					status: 'verified'
				}
			],
			notes: 'Added for GL target — audit safety batch. K4 = K + transitivity'
		},
		{
			id: 'modal-cube-k5',
			label: 'K5',
			subtitle: 'Modal logic with euclidean relation (5 axiom: ◇A → □◇A)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 46,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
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
					line: 38,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-d',
			label: 'D (modal)',
			subtitle: 'Modal logic with seriality (D axiom)',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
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
					line: 95,
					status: 'verified'
				}
			],
			notes: 'Split from modal — audit T4.1'
		},
		{
			id: 'modal-cube-k45',
			label: 'K45',
			subtitle: 'Modal logic with transitivity and euclidean relation',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 50,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-d4',
			label: 'D4',
			subtitle: 'Modal logic with seriality and transitivity',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 59,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-d5',
			label: 'D5',
			subtitle: 'Modal logic with seriality and euclidean relation',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 64,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-d45',
			label: 'D45',
			subtitle: 'Modal logic with seriality, transitivity, and euclidean relation',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-db',
			label: 'DB',
			subtitle: 'Modal logic with seriality and symmetry',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 75,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-tb',
			label: 'TB',
			subtitle: 'Modal logic with reflexivity and symmetry',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 80,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
		{
			id: 'modal-cube-kb5',
			label: 'KB5',
			subtitle: 'Modal logic with symmetry and euclidean relation',
			kind: 'logic',
			language: 'modal',
			family: 'modal-provability',
			cluster: 'modal-provability',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 85,
					status: 'verified'
				}
			],
			notes: 'Added from cslib Cube.lean — audit beam check'
		},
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
					line: 45,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-zf-zfc'
		},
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
					line: 96,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — pre855-set-theories'
		},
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
					line: 17,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-z2-aca0. Notation 𝗔𝗖𝗔₀'
		},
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
					line: 49,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-star-autonomous'
		},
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
					line: 33,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-sugihara'
		},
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
					line: 95,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2/T4.1 — frontier proof systems'
		},
		{
			id: 'frege',
			label: 'Frege',
			subtitle: 'Frege proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Frege.lean',
					line: 80,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'cutting-planes',
			label: 'Cutting Planes',
			subtitle: 'Cutting Planes proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/CuttingPlanes.lean',
					line: 104,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'polynomial-calculus',
			label: 'Polynomial Calculus',
			subtitle: 'Polynomial Calculus proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/PolynomialCalculus/Proof.lean',
					line: 102,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'nullstellensatz',
			label: 'Nullstellensatz',
			subtitle: 'Nullstellensatz proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/Nullstellensatz/Proof.lean',
					line: 200,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'sum-of-squares',
			label: 'Sum of Squares',
			subtitle: 'Sum of Squares (SoS) proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/SumOfSquares/Basic.lean',
					line: 93,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'pseudo-boolean',
			label: 'Pseudo-Boolean',
			subtitle: 'Pseudo-Boolean proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/PseudoBoolean.lean',
					line: 66,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'ips',
			label: 'IPS',
			subtitle: 'Ideal-Based Proof System (IPS)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/IPS.lean',
					line: 112,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'ls',
			label: 'Lovász–Schrijver',
			subtitle: 'Lovász–Schrijver proof system',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/LovaszSchrijver.lean',
					line: 128,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'pcr',
			label: 'PCR',
			subtitle: 'Polynomial Calculus with Resolution',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/CNF/PCR.lean',
					line: 169,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'cdcl',
			label: 'CDCL',
			subtitle: 'Conflict-Driven Clause Learning',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Resolution/CDCL.lean',
					line: 93,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'redundancy',
			label: 'Redundancy',
			subtitle: 'Redundancy proof system (LRAT/RUP)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Redundancy/Basic.lean',
					line: 87,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
		{
			id: 'plaisted-greenbaum',
			label: 'Plaisted–Greenbaum',
			subtitle: 'Plaisted–Greenbaum CNF transformation',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/PlaistedGreenbaumCNF.lean',
					line: 82,
					status: 'verified'
				}
			],
			notes: 'Added from audit T4.1 — frontier proof systems'
		},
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
					line: 44,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-ski'
		},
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
					line: 51,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-lambda-calculi'
		},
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
					line: 37,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-pts'
		},
		{
			id: 'imp',
			label: 'IMP',
			subtitle: 'IMP imperative language semantics (cslib-frontier)',
			kind: 'semantics',
			language: 'program',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/Imp/Syntax.lean',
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
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/SQL/Expr.lean',
					line: 69,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier-sql'
		},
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
					line: 31,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — unity-thin-polycategory'
		},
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
					line: 15,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-fol-interpretation'
		},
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
					line: 23,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-zoo-tooling'
		},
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
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/Probabilistic/OracleComp.lean',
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
					line: 72,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib-stateful-processes'
		},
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
					line: 31,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation-sep-repl'
		},
		{
			id: 'kripke-semantics',
			label: 'Kripke Semantics',
			subtitle: 'Kripke models for intuitionistic and classical logic (Foundation)',
			kind: 'semantics',
			language: 'first-order',
			family: 'first-second-order',
			cluster: 'fol-sol-hol',
			implementations: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Kripke/Basic.lean',
					line: 12,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — foundation Kripke semantics'
		},
		{
			id: 'relation-algebra',
			label: 'Relation Algebra',
			subtitle: 'Relation algebras and residuals (cslib)',
			kind: 'framework',
			language: 'other',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib',
					file: 'Cslib/Foundations/RelationAlgebra/Basic.lean',
					line: 38,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — cslib relation algebra'
		},
		{
			id: 'kpt-witnessing',
			label: 'KPT Witnessing',
			subtitle: 'KPT witnessing and conditional arithmetic (cslib-frontier)',
			kind: 'framework',
			language: 'arithmetic',
			family: 'program-arithmetic',
			cluster: 'arithmetic',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/KPTWitnessing.lean',
					line: 115,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier KPT witnessing'
		},
		{
			id: 'linear-equational',
			label: 'Linear Equational',
			subtitle: 'Linear equational calculus (cslib-frontier)',
			kind: 'proof-system',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/LinearEquationalCalculus.lean',
					line: 59,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier linear equational calculus'
		},
		{
			id: 'sigma-three',
			label: 'Σ₃ Normal Forms',
			subtitle: 'Σ₃/Π₃ CNF/DNF normal forms (cslib-frontier)',
			kind: 'framework',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/SigmaThree.lean',
					line: 68,
					status: 'verified'
				}
			],
			notes: 'Added from audit T1.2 — frontier Σ₃ normal forms'
		},
		{
			id: 'bicartesian-closed',
			label: 'Bicartesian Closed',
			subtitle: 'Bicartesian closed categories (IPC semantics)',
			kind: 'semantics',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/BicartesianClosed.lean',
					line: 62,
					status: 'verified',
					note: 'LJ.sound_bicartesianClosed'
				}
			],
			notes: 'Added from subagent scan — audit'
		},
		{
			id: 'boolean-semantics',
			label: 'Boolean Semantics',
			subtitle: 'Boolean algebra semantics for classical logic',
			kind: 'semantics',
			language: 'propositional',
			family: 'propositional',
			cluster: 'propositional-linear',
			implementations: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Semantics/Boolean.lean',
					line: 34,
					status: 'verified',
					note: 'LK.sound, LK.complete'
				}
			],
			notes: 'Added from subagent scan — audit'
		}
	],
	relations: [
		{
			id: 'follfp-captures-p',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference:
				'Immerman, Relational queries computable in polynomial time (1986); Vardi, The complexity of relational query languages (1982)',
			citation: {
				author: 'Immerman',
				work: 'Relational queries computable in polynomial time',
				year: 1986
			},
			note: 'FO(LFP) captures P on ordered finite structures.',
			from: 'fo-lfp',
			to: 'cx-p'
		},
		{
			id: 'sol-captures-ph',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference: 'Immerman, Descriptive Complexity (1999) (SO = PH on finite structures)',
			citation: { author: 'Immerman', work: 'Descriptive Complexity', year: 1999 },
			note: 'SO = PH on FINITE structures (Fagin/Immerman). Σ¹ₖ captures Σᵖₖ per level, not all of PH. Foundation SOL is not finite-model.',
			from: 'sol-foundation',
			to: 'cx-ph'
		},
		{
			id: 'eso-captures-np',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference:
				'Fagin, Generalized first-order spectra and polynomial-time recognizable sets (1974)',
			citation: {
				author: 'Fagin',
				work: 'Generalized first-order spectra and polynomial-time recognizable sets',
				year: 1974
			},
			note: 'Existential second-order logic captures NP.',
			from: 'eso',
			to: 'cx-np'
		},
		{
			id: 'fotc-captures-nl',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference: 'Immerman, Descriptive Complexity (1999)',
			citation: { author: 'Immerman', work: 'Descriptive Complexity', year: 1999 },
			note: 'FO with transitive closure captures NL.',
			from: 'fo-tc',
			to: 'cx-nl'
		},
		{
			id: 'fodtc-captures-l',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference: 'Immerman, Descriptive Complexity (1999)',
			citation: { author: 'Immerman', work: 'Descriptive Complexity', year: 1999 },
			note: 'FO with deterministic transitive closure captures L.',
			from: 'fo-dtc',
			to: 'cx-l'
		},
		{
			id: 'fopfp-captures-pspace',
			kind: 'captures',
			evidence: [],
			status: 'literature-only',
			reference: 'Immerman, Descriptive Complexity (1999)',
			citation: { author: 'Immerman', work: 'Descriptive Complexity', year: 1999 },
			note: 'FO with partial fixed point captures PSPACE.',
			from: 'fo-pfp',
			to: 'cx-pspace'
		},

		{
			id: 'omega1-weaker-isigma0-omega1',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 54,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Ω₁ ⊆ IΣ₀+Ω₁ holds by definition (the union includes the Ω₁ axioms); Lean: ModelsTheory.of_add_right instance (Omega1/Basic.lean:54), definition-level only — no dedicated ⪯ theorem.',
			weaker: 'arith:𝝮₁',
			stronger: 'arith:𝗜𝚺₀ ∪ 𝝮₁'
		},
		{
			id: 'real-etr-fragment-real-fo',
			kind: 'fragment-of',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
					line: 63,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'ETR is the existential fragment of the full FO theory of ℝ.',
			from: 'real-etr',
			to: 'real-fo'
		},
		{
			id: 'real-polynomial-fragment-etr',
			kind: 'fragment-of',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/RealArithmetic/Basic.lean',
					line: 45,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Polynomial terms form the basis of ETR formulas.',
			from: 'real-polynomial',
			to: 'real-etr'
		},
		{
			id: 'vpv-formulated-arith',
			kind: 'formulated-in',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/BoundedArithmetic/VPV.lean',
					line: 500,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'VPVModel is the two-sorted universal-theory structure; definition-level only, with no dedicated first-order translation theorem.',
			from: 'bounded-arith-vpv',
			to: 'fol-classical'
		},
		{
			id: 'pc-for-cutting-planes',
			kind: 'proof-calculus-for',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/CuttingPlanes.lean',
					line: 482,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Cutting Planes is a proof calculus for propositional unsatisfiability.',
			from: 'cutting-planes',
			to: 'cpc'
		},
		{
			id: 'pc-for-nullstellensatz',
			kind: 'proof-calculus-for',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'No CPC-related theorem found in Nullstellensatz/ — placeholder evidence removed (audit follow-up)',
			from: 'nullstellensatz',
			to: 'cpc'
		},
		{
			id: 'pc-for-polynomial-calculus',
			kind: 'proof-calculus-for',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/PolynomialCalculus/Proof.lean',
					line: 102,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Polynomial Calculus is a proof calculus for propositional unsatisfiability.',
			from: 'polynomial-calculus',
			to: 'cpc'
		},
		{
			id: 'pc-for-pseudo-boolean',
			kind: 'proof-calculus-for',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/PseudoBoolean.lean',
					line: 66,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Pseudo-Boolean is a proof calculus for propositional unsatisfiability.',
			from: 'pseudo-boolean',
			to: 'cpc'
		},
		{
			id: 'pc-for-sum-of-squares',
			kind: 'proof-calculus-for',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/SumOfSquares/Basic.lean',
					line: 93,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Sum of Squares is a proof calculus for propositional unsatisfiability.',
			from: 'sum-of-squares',
			to: 'cpc'
		},
		{
			id: 'pg-translation-cpc',
			kind: 'translation',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/PlaistedGreenbaumCNF.lean',
					line: 223
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Plaisted–Greenbaum CNF transformation from CPC formulas to equisatisfiable CNF — equisatisfiability proved (satisfiable_plaistedGreenbaumCNF_iff, PlaistedGreenbaumCNF.lean:223).',
			from: 'cpc',
			to: 'plaisted-greenbaum'
		},
		{
			id: 'pc-for-redundancy',
			kind: 'proof-calculus-for',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Redundancy/Basic.lean',
					line: 87,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Redundancy (LRAT/RUP) is a proof calculus for propositional unsatisfiability.',
			from: 'redundancy',
			to: 'cpc'
		},
		{
			id: 'psim-cdcl-resolution',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Resolution/CDCLSimulation.lean',
					line: 512
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'CDCL p-simulates resolution (CDCLSimulation.lean:506-548).',
			from: 'cdcl',
			to: 'resolution'
		},
		{
			id: 'psim-resolution-cdcl',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Resolution/CDCL.lean',
					line: 650
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Resolution p-simulates CDCL (CDCL.lean:646-652).',
			from: 'resolution',
			to: 'cdcl'
		},
		{
			id: 'psim-ef-frege',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/ExtendedFrege/CookReckhow.lean',
					line: 474
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Extended Frege p-simulates Frege (EF.proofSystem.PSimulates Frege.proofSystem).',
			from: 'extended-frege',
			to: 'frege'
		},
		{
			id: 'psim-ls-resolution',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/LovaszSchrijver.lean',
					line: 641
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Lovász–Schrijver p-simulates resolution (LovaszSchrijver.lean:637-666).',
			from: 'ls',
			to: 'resolution'
		},
		{
			id: 'psim-pcr-resolution',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/PolynomialCalculus/Resolution.lean',
					line: 263
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'PCR p-simulates resolution (PolynomialCalculus/Resolution.lean:259-267).',
			from: 'pcr',
			to: 'resolution'
		},
		{
			id: 'psim-ips-ef',
			kind: 'p-simulates',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/Algebraic/IPS/ExtendedFrege.lean',
					line: 1897
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'IPS p-simulates Extended Frege (IPS/ExtendedFrege.lean:1897-1943).',
			from: 'ips',
			to: 'extended-frege'
		},
		{
			id: 'arith-0',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 24
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗕𝚺0 eq 𝗕𝚺₁)',
			from: 'arith:𝗕𝚺0',
			to: 'arith:𝗕𝚺₁'
		},
		{
			id: 'arith-1',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 30
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗕𝚺2 eq 𝗕𝚷1)',
			from: 'arith:𝗕𝚺2',
			to: 'arith:𝗕𝚷1'
		},
		{
			id: 'arith-2',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 22
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗕𝚺2 sub 𝗜𝚺2)',
			weaker: 'arith:𝗕𝚺2',
			stronger: 'arith:𝗜𝚺2'
		},
		{
			id: 'arith-3',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 28
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗕𝚺₁ eq 𝗕𝚷0)',
			from: 'arith:𝗕𝚺₁',
			to: 'arith:𝗕𝚷0'
		},
		{
			id: 'arith-4',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 20
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗕𝚺₁ sub 𝗜𝚺₁)',
			weaker: 'arith:𝗕𝚺₁',
			stronger: 'arith:𝗜𝚺₁'
		},
		{
			id: 'arith-5',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
					line: 74
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗘𝗔 sub 𝗜𝚺₁)',
			weaker: 'arith:𝗘𝗔',
			stronger: 'arith:𝗜𝚺₁'
		},
		{
			id: 'arith-6',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/R0/Basic.lean',
					line: 34
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗘𝗤 ℒₒᵣ sub 𝗥₀)',
			weaker: 'arith:𝗘𝗤 ℒₒᵣ',
			stronger: 'arith:𝗥₀'
		},
		{
			id: 'arith-7',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 749
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝗢𝗽𝗲𝗻 sub 𝗜𝚺₀)',
			weaker: 'arith:𝗜𝗢𝗽𝗲𝗻',
			stronger: 'arith:𝗜𝚺₀'
		},
		{
			id: 'arith-8',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 58
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚫 2 sub 𝗕𝚺2)',
			weaker: 'arith:𝗜𝚫 2',
			stronger: 'arith:𝗕𝚺2'
		},
		{
			id: 'arith-9',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schema/DeltaInduction.lean',
					line: 104
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚫₀ eq 𝗜𝚺₀)',
			from: 'arith:𝗜𝚫₀',
			to: 'arith:𝗜𝚺₀'
		},
		{
			id: 'arith-10',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 56
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚫₁ sub 𝗕𝚺₁)',
			weaker: 'arith:𝗜𝚫₁',
			stronger: 'arith:𝗕𝚺₁'
		},
		{
			id: 'arith-11',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 38
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺2 eq 𝗜𝚷2)',
			from: 'arith:𝗜𝚺2',
			to: 'arith:𝗜𝚷2'
		},
		{
			id: 'arith-12',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 60
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺2 sub 𝗣𝗔)',
			weaker: 'arith:𝗜𝚺2',
			stronger: 'arith:𝗣𝗔'
		},
		{
			id: 'arith-13',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 52
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₀ sub 𝗜𝚫₁)',
			weaker: 'arith:𝗜𝚺₀',
			stronger: 'arith:𝗜𝚫₁'
		},
		{
			id: 'arith-14',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 32
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₀ eq 𝗜𝚺⁺₀)',
			from: 'arith:𝗜𝚺₀',
			to: 'arith:𝗜𝚺⁺₀'
		},
		{
			id: 'arith-15',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Omega1/Basic.lean',
					line: 153
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₀ sub 𝗜𝚺₀ ∪ 𝝮₁)',
			weaker: 'arith:𝗜𝚺₀',
			stronger: 'arith:𝗜𝚺₀ ∪ 𝝮₁'
		},
		{
			id: 'arith-16',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/EA/Basic.lean',
					line: 71
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₀ ∪ 𝝮₁ sub 𝗘𝗔)',
			weaker: 'arith:𝗜𝚺₀ ∪ 𝝮₁',
			stronger: 'arith:𝗘𝗔'
		},
		{
			id: 'arith-17',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 54
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ sub 𝗜𝚫 2)',
			weaker: 'arith:𝗜𝚺₁',
			stronger: 'arith:𝗜𝚫 2'
		},
		{
			id: 'arith-18',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 34
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ eq 𝗜𝚷₁)',
			from: 'arith:𝗜𝚺₁',
			to: 'arith:𝗜𝚷₁'
		},
		{
			id: 'arith-19',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 36
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ eq 𝗜𝚺⁺₁)',
			from: 'arith:𝗜𝚺₁',
			to: 'arith:𝗜𝚺⁺₁'
		},
		{
			id: 'arith-20',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 15
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Second.lean',
					line: 35
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ ssub 𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁)',
			weaker: 'arith:𝗜𝚺₁',
			stronger: 'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁'
		},
		{
			id: 'arith-21',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 19
				},
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Second.lean',
					line: 40
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ ssub 𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Incon 𝗜𝚺₁)',
			weaker: 'arith:𝗜𝚺₁',
			stronger: 'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Incon 𝗜𝚺₁'
		},
		{
			id: 'arith-22',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 17
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁ ssub 𝗧𝗔)',
			weaker: 'arith:𝗜𝚺₁ ∪ FFL.FirstOrder.Theory.Con 𝗜𝚺₁',
			stronger: 'arith:𝗧𝗔'
		},
		{
			id: 'arith-23',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 42
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗟𝚷1 eq 𝗜𝚺₁)',
			from: 'arith:𝗟𝚷1',
			to: 'arith:𝗜𝚺₁'
		},
		{
			id: 'arith-24',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 40
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗟𝚺1 eq 𝗜𝚺₁)',
			from: 'arith:𝗟𝚺1',
			to: 'arith:𝗜𝚺₁'
		},
		{
			id: 'arith-25',
			kind: 'equivalent',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Examples.lean',
					line: 44
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗟𝚺2 eq 𝗜𝚺2)',
			from: 'arith:𝗟𝚺2',
			to: 'arith:𝗜𝚺2'
		},
		{
			id: 'arith-26',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 21
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗣𝗔 ssub 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔)',
			weaker: 'arith:𝗣𝗔',
			stronger: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔'
		},
		{
			id: 'arith-27',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 25
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗣𝗔 ssub 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔)',
			weaker: 'arith:𝗣𝗔',
			stronger: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon 𝗣𝗔'
		},
		{
			id: 'arith-28',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 27
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ssub 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔))',
			weaker: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔',
			stronger:
				'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ∪ FFL.FirstOrder.Theory.Incon (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔)'
		},
		{
			id: 'arith-29',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Incompleteness/Examples.lean',
					line: 23
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔 ssub 𝗧𝗔)',
			weaker: 'arith:𝗣𝗔 ∪ FFL.FirstOrder.Theory.Con 𝗣𝗔',
			stronger: 'arith:𝗧𝗔'
		},
		{
			id: 'arith-30',
			kind: 'weaker-than',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/Schemata.lean',
					line: 286
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗣𝗔⁻ sub 𝗜𝗢𝗽𝗲𝗻)',
			weaker: 'arith:𝗣𝗔⁻',
			stronger: 'arith:𝗜𝗢𝗽𝗲𝗻'
		},
		{
			id: 'arith-31',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/PeanoMinus/Basic.lean',
					line: 576
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗤 ssub 𝗣𝗔⁻)',
			weaker: 'arith:𝗤',
			stronger: 'arith:𝗣𝗔⁻'
		},
		{
			id: 'arith-32',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
					line: 111
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗥 ssub 𝗤)',
			weaker: 'arith:𝗥',
			stronger: 'arith:𝗤'
		},
		{
			id: 'arith-33',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/Arithmetic/R/Basic.lean',
					line: 117
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Foundation/Zoo/arithmetic.json (𝗥₀ ssub 𝗥)',
			weaker: 'arith:𝗥₀',
			stronger: 'arith:𝗥'
		},
		{
			id: 'zoo-0',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference:
				'Johansson, Der Minimalkalkül, ein reduzierter intuitionistischer Formalismus (1937)',
			citation: {
				author: 'Johansson',
				work: 'Der Minimalkalkül, ein reduzierter intuitionistischer Formalismus',
				year: 1937
			},
			note: 'IPC extends MPC with ex falso quodlibet (⊥ → A); the inclusion is strict. No Lean proof of the inclusion was found (only generic helper lemmas at Hilbert/Basic.lean:89,124) — textbook: Johansson 1937.',
			weaker: 'mpc',
			stronger: 'ipc'
		},

		{
			id: 'zoo-1',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Troelstra–van Dalen, Constructivism in Mathematics (1988)',
			citation: {
				author: 'Troelstra–van Dalen',
				work: 'Constructivism in Mathematics',
				year: 1988
			},
			note: 'CPC extends IPC with Excluded Middle / Double-Negation Elimination; the inclusion is strict. No Lean proof of the inclusion was found — textbook: Troelstra–van Dalen 1988.',
			weaker: 'ipc',
			stronger: 'cpc'
		},

		{
			id: 'zoo-3',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 50,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: "ILLᵉ_ι extends ILL with ?, ⅋, ⊥, 1, 0. Unity naming (Formulas.lean:101-108): ⊤ = tensor unit, ⊥ = par unit, 1 = with-unit, 0 = plus unit; unlike Girard's standard convention (1 = tensor unit, ⊤ = with-unit).",
			from: 'ill',
			to: 'ille'
		},
		{
			id: 'zoo-4',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'MELL extends MLL with exponentials (!, ?). Conceptual textbook hierarchy (Girard 1987), not a repository dependency — both nodes happen to live in Foundation-pre-855.',
			weaker: 'mll-pre855',
			stronger: 'mell'
		},
		{
			id: 'zoo-5',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'CLL extends MELL with additives (&, ⊕). Conceptual textbook hierarchy (Girard 1987), not a repository dependency: the chain crosses repos (MELL is pre-855, CLL is cslib) and pre-855 has only first-order LL (cll-pre855), so no per-repo propositional chain exists yet.',
			weaker: 'mell',
			stronger: 'cll-cslib'
		},
		{
			id: 'zoo-12',
			kind: 'fragment-of',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/QBF.lean',
					line: 429
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'CPC is the quantifier-free fragment of QBF, embedded via ofCNF (QBF.lean:340-344,420-433).',
			from: 'cpc',
			to: 'qbf'
		},
		{
			id: 'zoo-13',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 99,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Girard embedding of ff-free IL formulas into ILL.',
			from: 'ipc',
			to: 'ill'
		},
		{
			id: 'zoo-14',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 75,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'ILe.T embeds ILᵉ (INC) into ILLᵉ_ι (ILC_ι): Δ ⊢ Γ ↦ !𝒯(Δ) ⊢ 𝒯(Γ).',
			from: 'ile',
			to: 'ille'
		},
		{
			id: 'zoo-15',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 129,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'CLLneg.T embeds CLL⁻ (CLC) into ILLᵉ_ι (ILC_ι): Δ ⊢ Γ ↦ 𝒯(Δ) ⊢ ?𝒯(Γ).',
			from: 'cll-neg',
			to: 'ille'
		},
		{
			id: 'zoo-16',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 142,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'CL.Twn embeds CPC (LK) into ILᵉ (INC): Δ ⊢ Γ ↦ 𝒯(Δ) ⊢ ?𝒯(Γ).',
			from: 'cpc',
			to: 'ile'
		},
		{
			id: 'zoo-17',
			kind: 'translation',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 88,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'CL.Tbang embeds CPC (LK) into CLL⁻ (CLC): Δ ⊢ Γ ↦ !𝒯(Δ) ⊢ 𝒯(Γ).',
			from: 'cpc',
			to: 'cll-neg'
		},
		{
			id: 'unity-ljm-inc-conservative',
			kind: 'conservative-extension',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/INCConservative.lean',
					line: 466
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'INC is a conservative extension of minimal logic LJᵐ (incConservativeMin).',
			from: 'il-ljm',
			to: 'inc'
		},
		{
			id: 'zoo-18',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Troelstra–van Dalen, Constructivism in Mathematics (1988)',
			citation: {
				author: 'Troelstra–van Dalen',
				work: 'Constructivism in Mathematics',
				year: 1988
			},
			note: 'IFOL extends IPC with first-order terms and quantifiers.',
			weaker: 'ipc',
			stronger: 'ifol'
		},
		{
			id: 'zoo-19',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Enderton, A Mathematical Introduction to Logic (2001)',
			citation: { author: 'Enderton', work: 'A Mathematical Introduction to Logic', year: 2001 },
			note: 'FOL extends CPC with first-order terms, equality, and quantifiers (Enderton 2001).',
			weaker: 'cpc',
			stronger: 'fol-classical'
		},
		{
			id: 'zoo-20',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Troelstra–van Dalen, Constructivism in Mathematics (1988)',
			citation: {
				author: 'Troelstra–van Dalen',
				work: 'Constructivism in Mathematics',
				year: 1988
			},
			note: 'Classical FOL adds Excluded Middle / DNE to intuitionistic IFOL.',
			weaker: 'ifol',
			stronger: 'fol-classical'
		},
		{
			id: 'zoo-22a',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/TransitiveClosure/Expressiveness.lean',
					line: 64
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/TransitiveClosure/Expressiveness.lean',
					line: 85
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'FO ⊂ FO(TC): transitive closure is definable in FO(TC) (exists_formula_reflTransGen, :64) and not FO-equivalent on finite structures (exists_formula_not_fo_equivalent, :85) — strictness proved in Lean.',
			weaker: 'fol-classical',
			stronger: 'fo-tc'
		},
		{
			id: 'zoo-22b',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Immerman, Descriptive Complexity (1999)',
			citation: { author: 'Immerman', work: 'Descriptive Complexity', year: 1999 },
			note: 'FO ⊂ FO(LFP). Strict on finite ordered structures because FO = uniform AC⁰ ∌ parity, while FO(LFP) = P ∋ parity.',
			weaker: 'fol-classical',
			stronger: 'fo-lfp'
		},
		{
			id: 'zoo-23',
			kind: 'fragment-of',
			evidence: [],
			status: 'literature-only',
			reference:
				'Ebbinghaus–Flum, Finite Model Theory (1995); Immerman, Descriptive Complexity (1999) (finite structures)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO(LFP) ⊆ SOL: LFP is second-order definable (Ebbinghaus–Flum 1995). Over finite structures FO(LFP) = P and SO = PH (Immerman 1999). Over arbitrary structures the inclusion is strict: SO can express finiteness (Dedekind), which FO(LFP) cannot. ESO captures NP, not full SOL.',
			from: 'fo-lfp',
			to: 'sol-frontier'
		},
		{
			id: 'zoo-27',
			kind: 'translation',
			evidence: [],
			status: 'unverified',
			reference: 'Finite words embed into finite trees as unary chains — standard construction',
			note: 'Finite words embed into finite trees as unary chains.',
			from: 'word-mso',
			to: 'tree-mso'
		},
		{
			id: 'zoo-28',
			kind: 'translation',
			evidence: [],
			status: 'unverified',
			reference:
				'Finite binary trees interpret inside the infinite binary tree — standard construction',
			note: 'Finite binary trees interpret inside the infinite binary tree of S2S.',
			from: 'tree-mso',
			to: 's2s'
		},
		{
			id: 'zoo-30',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'Chellas, Modal Logic: An Introduction (1980)',
			citation: { author: 'Chellas', work: 'Modal Logic: An Introduction', year: 1980 },
			note: 'Normal modal logic K extends CPC with □ and ◇.',
			weaker: 'cpc',
			stronger: 'modal-cube-k'
		},
		{
			id: 'zoo-31',
			kind: 'specialization',
			evidence: [
				{
					repo: 'alc',
					file: 'Alc/Basic.lean',
					line: 47,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'ALC is a syntactic variant of multimodal K_m (contained in Modal Cube).',
			from: 'alc',
			to: 'modal-mk'
		},
		{
			id: 'zoo-32',
			kind: 'specialization',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/HML/Basic.lean',
					line: 69,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'HML is action-indexed multimodal K_m over labelled transition systems.',
			from: 'hml',
			to: 'modal-mk'
		},
		{
			id: 'zoo-33',
			kind: 'specialization',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/BTL/Basic.lean',
					line: 48,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'BTL is a specialization of multimodal Kₘ — its proposition type is a type alias of the multimodal modal proposition (BTL/Basic.lean:48: abbrev Proposition Atom := Modal.Proposition τBTL Atom). Definition-level only.',
			from: 'btl',
			to: 'modal-mk'
		},
		{
			id: 'zoo-34',
			kind: 'translation',
			evidence: [],
			status: 'literature-only',
			reference: 'van Benthem, Modal Correspondence Theory (1976)',
			citation: { author: 'van Benthem', work: 'Modal Correspondence Theory', year: 1976 },
			note: 'Via the Standard Translation, modal logic is the bisimulation-invariant fragment of FOL.',
			from: 'modal-cube-k',
			to: 'fol-classical'
		},
		{
			id: 'zoo-35',
			kind: 'translation',
			evidence: [],
			status: 'literature-only',
			reference: 'van Benthem, Modal Correspondence Theory (1976)',
			citation: { author: 'van Benthem', work: 'Modal Correspondence Theory', year: 1976 },
			note: 'K_m embeds into 2-variable FOL (FO², i.e. fo-k with k=2).',
			from: 'modal-cube-k',
			to: 'fo-k'
		},
		{
			id: 'zoo-36',
			kind: 'translation',
			evidence: [],
			status: 'literature-only',
			reference:
				'Blackburn–de Rijke–Venema, Modal Logic (2001); Gabbay–Hodkinson–Reynolds, Temporal Logic (1994)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'BTL embeds into FOL over a binary accessibility relation via the standard translation (Blackburn–de Rijke–Venema 2001; cf. Gabbay–Hodkinson–Reynolds 1994) — not yet proved in Lean.',
			from: 'btl',
			to: 'fol-classical'
		},
		{
			id: 'modal-strict-fol',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference: 'van Benthem, Modal Correspondence Theory (1976)',
			citation: { author: 'van Benthem', work: 'Modal Correspondence Theory', year: 1976 },
			note: 'FO is strictly more expressive than modal logic (bisimulation-invariant fragment).',
			weaker: 'modal-cube-k',
			stronger: 'fol-classical'
		},
		{
			id: 'btl-strict-fol',
			kind: 'weaker-than',
			strict: true,
			evidence: [],
			status: 'literature-only',
			reference:
				'Blackburn–de Rijke–Venema, Modal Logic (2001); Gabbay–Hodkinson–Reynolds, Temporal Logic (1994)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'FO is strictly more expressive than tense logic BTL — BTL is a proper fragment of FO via the standard translation (Blackburn–de Rijke–Venema 2001; cf. Gabbay–Hodkinson–Reynolds 1994), not yet proved in Lean.',
			weaker: 'btl',
			stronger: 'fol-classical'
		},
		{
			id: 'zoo-38',
			kind: 'translation',
			evidence: [],
			status: 'literature-only',
			reference:
				'Kamp, Tense Logic and the Theory of Linear Order (1968); Gabbay–Pnueli–Shelah–Stavi, On the temporal analysis of fairness (1980)',
			citation: { author: 'Kamp', work: 'Tense Logic and the Theory of Linear Order', year: 1968 },
			note: 'Over ω-traces, LTL (future-only) has the expressive power of FO[<]: Kamp 1968 for Since/Until over Dedekind-complete orders, Gabbay–Pnueli–Shelah–Stavi 1980 for future-only LTL over ℕ.',
			from: 'ltl',
			to: 'fol-classical'
		},
		{
			id: 'zoo-40',
			kind: 'axiomatic-extension',
			evidence: [],
			status: 'literature-only',
			reference: 'Boolos, The Logic of Provability (1993)',
			citation: { author: 'Boolos', work: 'The Logic of Provability', year: 1993 },
			note: 'GL is K4 extended with the Löb axiom □(□A → A) → □A (Boolos 1993).',
			from: 'modal-cube-k4',
			to: 'prov:GL'
		},
		{
			id: 'zoo-41',
			kind: 'axiomatic-extension',
			evidence: [],
			status: 'literature-only',
			reference: 'Boolos, The Logic of Provability (1993)',
			citation: { author: 'Boolos', work: 'The Logic of Provability', year: 1993 },
			note: 'Grz is S4 extended with the Grzegorczyk axiom □(□(A → □A) → A) → A (Boolos 1993).',
			from: 'modal-cube-s4',
			to: 'prov:Grz'
		},
		{
			id: 'zoo-42',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 31
				},
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/GLPlusBoxBot/Basic.lean',
					line: 54
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GL ⪱ GL + □⊥.',
			weaker: 'prov:GL',
			stronger: 'prov:GLPlusBoxBot1'
		},
		{
			id: 'zoo-43',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 43
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GL ⪱ GLα {0}.',
			weaker: 'prov:GL',
			stronger: 'prov:GLAlpha0'
		},
		{
			id: 'zoo-44',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 51
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'Proven in Foundation/ProvabilityLogic/Example.lean: GLα {0} ⪱ A.',
			weaker: 'prov:GLAlpha0',
			stronger: 'prov:A'
		},
		{
			id: 'zoo-45',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/A/Basic.lean',
					line: 107
				},
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/A/Basic.lean',
					line: 131
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'A ⪯ D proved (A/Basic.lean:107); strictness A ⪱ D proved under [Inhabited α] (A/Basic.lean:131-132, of_unprovable_provable).',
			weaker: 'prov:A',
			stronger: 'prov:D'
		},
		{
			id: 'zoo-46',
			kind: 'weaker-than',
			strict: true,
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/D/Basic.lean',
					line: 38
				},
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/D/Basic.lean',
					line: 70
				}
			],
			status: 'lean-verified',
			strictStatus: 'lean-verified',
			reference: '',
			note: 'D ⪯ S proved (D/Basic.lean:38-40); strictness D ⪱ S proved under [Inhabited α] (D/Basic.lean:70, of_unprovable_provable).',
			weaker: 'prov:D',
			stronger: 'prov:S'
		},
		{
			id: 'zoo-48',
			kind: 'formulated-in',
			evidence: [],
			status: 'literature-only',
			reference: 'Hodges, Model Theory (1993)',
			citation: { author: 'Hodges', work: 'Model Theory', year: 1993 },
			note: 'EQ ℒₒᵣ is a first-order theory formulated inside classical FOL (pure equality theory in an arbitrary language, Hodges 1993).',
			from: 'arith:𝗘𝗤 ℒₒᵣ',
			to: 'fol-classical'
		},
		{
			id: 'zoo-51',
			kind: 'formulated-in',
			evidence: [],
			status: 'literature-only',
			reference: 'Marker, Model Theory: An Introduction (2002)',
			citation: { author: 'Marker', work: 'Model Theory: An Introduction', year: 2002 },
			note: 'Full FO theory of ℝ is formulated in classical FOL over (ℝ, +, ·, <) — real closed fields as an FOL theory (Marker 2002).',
			from: 'real-fo',
			to: 'fol-classical'
		},
		{
			id: 'zoo-54',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 28
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Solovay arithmetical completeness: □ interpreted as PA-provability.',
			from: 'prov:GL',
			to: 'arith:𝗣𝗔'
		},
		{
			id: 'zoo-55',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 59
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Relative provability logic: PL(PA, TA) ≊ S.',
			from: 'prov:S',
			to: 'pl-pa-ta'
		},
		{
			id: 'zoo-56',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 56
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Relative provability logic: PL(PA, PA+Con) ≊ GLα{0}.',
			from: 'prov:GLAlpha0',
			to: 'pl-pa-pa-con'
		},
		{
			id: 'zoo-57',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 34
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Relative provability logic: PL(PA∪Incon PA) ≊ GL+□⊥1.',
			from: 'prov:GLPlusBoxBot1',
			to: 'pl-pa-pa-incon'
		},
		{
			id: 'pl-isigma1-con-edge',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 62
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Relative provability logic: PL(IΣ₁, IΣ₁+Conω) ≊ A.',
			from: 'prov:A',
			to: 'pl-isigma1-con'
		},
		{
			id: 'pl-isigma1-rfn-edge',
			kind: 'provability-logic-of',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/ProvabilityLogic/Example.lean',
					line: 68
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Relative provability logic: PL(IΣ₁, IΣ₁+RfnΣ₁) ≊ D.',
			from: 'prov:D',
			to: 'pl-isigma1-rfn'
		},
		{
			id: 'glivenko-cpc-ipc',
			kind: 'glivenko-translation',
			from: 'cpc',
			to: 'ipc',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
					line: 1091
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Glivenko translation: A ↦ ¬¬A embeds CPC into IPC (classical theorem A yields intuitionistic ¬¬A)'
		},
		{
			id: 'godel-gentzen-fol-ifol',
			kind: 'translation',
			from: 'fol-classical',
			to: 'ifol',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/FirstOrder/LJ/GoedelGentzen.lean',
					line: 209
				},
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
					line: 1202
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Gödel–Gentzen negative translation embeds classical FOL into intuitionistic FOL'
		},
		{
			id: 'gmt-ipc-s4',
			kind: 'translation',
			from: 'ipc',
			to: 'modal-cube-s4',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Foundations/Logic/IntuitionisticHeytingGlivenkoKripkeAndModalS4.lean',
					line: 3035
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Gödel–Mozes–de Jongh translation: IPC ↔ S4 via □A ↦ A (audit T3.3)'
		},
		{
			id: 'modal-k-weaker-d',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-d',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 110
				}
			],
			status: 'lean-verified',
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			reference: '',
			note: 'K ⊆ D proved in Lean (Cube.lean:110, k_subset_d). Strictness K ⊊ D is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'modal-k-weaker-b',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-b',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 113
				}
			],
			status: 'lean-verified',
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			reference: '',
			note: 'K ⊆ B proved in Lean (Cube.lean:113, k_subset_b). Strictness K ⊊ B is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'modal-k-weaker-t',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-t',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 126
				}
			],
			status: 'lean-verified',
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			reference: '',
			note: 'K ⊆ T proved in Lean (Cube.lean:126, k_subset_t). Strictness K ⊊ T is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'modal-d-weaker-t',
			kind: 'weaker-than',
			strict: true,
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			weaker: 'modal-cube-d',
			stronger: 'modal-cube-t',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 123
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'D ⊆ T proved in Lean (Cube.lean:123). Strictness D ⊊ T is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'modal-k-weaker-k4',
			kind: 'weaker-than',
			strict: true,
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-k4',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 116
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'K ⊆ K4 proved in Lean (Cube.lean:116). Strictness K ⊊ K4 is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'modal-k-weaker-k5',
			kind: 'weaker-than',
			strict: true,
			strictStatus: 'literature-only',
			strictCitation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-k5',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/Modal/Unimodal/Cube.lean',
					line: 119
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'K ⊆ K5 proved in Lean (Cube.lean:119). Strictness K ⊊ K5 is textbook (Blackburn–de Rijke–Venema 2001), not proved in Lean.'
		},
		{
			id: 'eso-fragment-sol',
			kind: 'fragment-of',
			from: 'eso',
			to: 'sol-frontier',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Basic.lean',
					line: 188
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'ESO → SO embedding (proved, audit T2.8)'
		},
		{
			id: 'fok-fragment-fol',
			kind: 'fragment-of',
			from: 'fo-k',
			to: 'fol-classical',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/FiniteVariable/Basic.lean',
					line: 442
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'FOᵏ → FO translation — realization preservation proved (realize_toFormula, FiniteVariable/Basic.lean:442).'
		},
		{
			id: 'fok-fragment-ck',
			kind: 'fragment-of',
			from: 'fo-k',
			to: 'c-k',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/FiniteVariable/Counting.lean',
					line: 179
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'FOᵏ → Cᵏ translation (proved, audit T2.8)'
		},

		{
			id: 'modal-k-weaker-s5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k',
			stronger: 'modal-cube-s5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'K ⊆ S5 — transitive closure of proved edges, not yet proved in Lean'
		},
		{
			id: 'modal-d-weaker-d4',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d',
			stronger: 'modal-cube-d4',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D ⊆ D4 — adding transitivity (4 axiom)'
		},
		{
			id: 'modal-d-weaker-d5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d',
			stronger: 'modal-cube-d5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D ⊆ D5 — adding euclidean (5 axiom)'
		},
		{
			id: 'modal-d-weaker-db',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d',
			stronger: 'modal-cube-db',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D ⊆ DB — adding symmetry (B axiom)'
		},
		{
			id: 'modal-t-weaker-tb',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-t',
			stronger: 'modal-cube-tb',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'T ⊆ TB — adding symmetry (B axiom)'
		},
		{
			id: 'modal-k4-weaker-s4',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k4',
			stronger: 'modal-cube-s4',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'K4 ⊆ S4 — adding reflexivity (T axiom)'
		},
		{
			id: 'modal-k4-weaker-k45',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k4',
			stronger: 'modal-cube-k45',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'K4 ⊆ K45 — adding euclidean (5 axiom)'
		},
		{
			id: 'modal-b-weaker-tb',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-b',
			stronger: 'modal-cube-tb',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'B ⊆ TB — adding reflexivity (T axiom)'
		},
		{
			id: 'modal-d4-weaker-d45',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d4',
			stronger: 'modal-cube-d45',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D4 ⊆ D45 — adding euclidean (5 axiom)'
		},
		{
			id: 'modal-d5-weaker-d45',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d5',
			stronger: 'modal-cube-d45',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D5 ⊆ D45 — adding transitivity (4 axiom)'
		},
		{
			id: 'modal-b-weaker-kb5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-b',
			stronger: 'modal-cube-kb5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'B ⊆ KB5 — adding euclidean (5 axiom)'
		},
		{
			id: 'modal-k5-weaker-kb5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-k5',
			stronger: 'modal-cube-kb5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'K5 ⊆ KB5 — adding symmetry (B axiom)'
		},
		{
			id: 'modal-s4-weaker-grz',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-s4',
			stronger: 'prov:Grz',
			evidence: [],
			status: 'literature-only',
			reference: 'Boolos, The Logic of Provability (1993)',
			citation: { author: 'Boolos', work: 'The Logic of Provability', year: 1993 },
			note: 'S4 ⊆ Grz — Grz is S4 plus the Grzegorczyk axiom (Boolos 1993), not yet proved in Lean (audit T3.3)'
		},
		{
			id: 'k3-weaker-cpc',
			kind: 'weaker-than',
			strict: true,
			weaker: 'k3-matrix',
			stronger: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Priest, Introduction to Non-Classical Logic (2008)',
			citation: { author: 'Priest', work: 'Introduction to Non-Classical Logic', year: 2008 },
			note: 'K3 consequence ⊂ CPC consequence — CPC proves excluded middle, while K3 does not; textbook: Priest 2008. Not proved in Lean (audit T3.3).'
		},
		{
			id: 'fde-weaker-cpc',
			kind: 'weaker-than',
			strict: true,
			weaker: 'fde',
			stronger: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Priest, Introduction to Non-Classical Logic (2008)',
			citation: { author: 'Priest', work: 'Introduction to Non-Classical Logic', year: 2008 },
			note: 'FDE consequence ⊂ CPC consequence — CPC proves excluded middle, while FDE does not; textbook: Priest 2008. Not proved in Lean (audit T3.3).'
		},
		{
			id: 'fde-weaker-k3',
			kind: 'weaker-than',
			strict: true,
			weaker: 'fde',
			stronger: 'k3-matrix',
			evidence: [],
			status: 'literature-only',
			reference: 'Priest, Introduction to Non-Classical Logic (2008)',
			citation: { author: 'Priest', work: 'Introduction to Non-Classical Logic', year: 2008 },
			note: 'FDE consequence ⊂ K3 consequence — K3 validates p ∧ ¬p ⊨ q, while FDE does not (a both-valued p is a countermodel); textbook: Priest 2008. Not proved in Lean (audit T3.3).'
		},
		{
			id: 'word-mso-fragment-sol',
			kind: 'fragment-of',
			from: 'word-mso',
			to: 'sol-frontier',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'WordMSO → SOL — no bridge theorem in Lean, standard result (audit T3.3)'
		},
		{
			id: 'tree-mso-fragment-sol',
			kind: 'fragment-of',
			from: 'tree-mso',
			to: 'sol-frontier',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'TreeMSO → SOL — no bridge theorem in Lean, standard result (audit T3.3)'
		},
		{
			id: 's2s-fragment-sol',
			kind: 'fragment-of',
			from: 's2s',
			to: 'sol-frontier',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'S2S → SOL — no bridge theorem in Lean, standard result (audit T3.3)'
		},
		{
			id: 'ltl-translation-s1s',
			kind: 'translation',
			from: 'ltl',
			to: 's1s',
			evidence: [],
			status: 'literature-only',
			reference: 'Kamp, Tense Logic and the Theory of Linear Order (1968)',
			citation: { author: 'Kamp', work: 'Tense Logic and the Theory of Linear Order', year: 1968 },
			note: 'LTL → S1S — via ω-regular (both directions proved separately), direct theorem not in Lean (audit T3.3)'
		},
		{
			id: 'bst-formulated-fol',
			kind: 'formulated-in',
			from: 'bst',
			to: 'fol-classical',
			evidence: [],
			status: 'literature-only',
			reference: 'Enderton, Elements of Set Theory (1977)',
			citation: { author: 'Enderton', work: 'Elements of Set Theory', year: 1977 },
			note: 'BST is a first-order theory formulated in classical FOL — standard presentation of set theory as an FOL theory (Enderton 1977). Not proved in Lean (audit T3.3).'
		},
		{
			id: 'zermelo-formulated-fol',
			kind: 'formulated-in',
			from: 'zermelo',
			to: 'fol-classical',
			evidence: [],
			status: 'literature-only',
			reference: 'Jech, Set Theory (2003)',
			citation: { author: 'Jech', work: 'Set Theory', year: 2003 },
			note: 'Z is a first-order theory — formulated-in FOL (audit T3.3)'
		},
		{
			id: 'zf-formulated-fol',
			kind: 'formulated-in',
			from: 'zf',
			to: 'fol-classical',
			evidence: [],
			status: 'literature-only',
			reference: 'Jech, Set Theory (2003)',
			citation: { author: 'Jech', work: 'Set Theory', year: 2003 },
			note: 'ZF is a first-order theory — formulated-in FOL (audit T3.3)'
		},
		{
			id: 'zfc-formulated-fol',
			kind: 'formulated-in',
			from: 'zfc',
			to: 'fol-classical',
			evidence: [],
			status: 'literature-only',
			reference: 'Jech, Set Theory (2003)',
			citation: { author: 'Jech', work: 'Set Theory', year: 2003 },
			note: 'ZFC is a first-order theory — formulated-in FOL (audit T3.3)'
		},
		{
			id: 'z2-formulated-sol',
			kind: 'formulated-in',
			from: 'z2',
			to: 'sol-foundation',
			evidence: [],
			status: 'literature-only',
			reference: 'Simpson, Subsystems of Second Order Arithmetic (1999)',
			citation: { author: 'Simpson', work: 'Subsystems of Second Order Arithmetic', year: 1999 },
			note: 'Formalized in Foundation’s SecondOrder library. Mathematically a two-sorted first-order theory (Simpson 1999); under full second-order semantics Z₂ would be categorical, a different object.'
		},
		{
			id: 'aca0-formulated-sol',
			kind: 'formulated-in',
			from: 'aca0',
			to: 'sol-foundation',
			evidence: [],
			status: 'literature-only',
			reference: 'Simpson, Subsystems of Second Order Arithmetic (1999)',
			citation: { author: 'Simpson', work: 'Subsystems of Second Order Arithmetic', year: 1999 },
			note: 'Formalized in Foundation’s SecondOrder library. Mathematically a two-sorted first-order theory with arithmetical comprehension (Simpson 1999); do not interpret this node as full second-order semantics.'
		},
		{
			id: 'eso-horn-fragment-eso',
			kind: 'fragment-of',
			from: 'eso-horn',
			to: 'eso',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Horn.lean',
					line: 307
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Horn → ESO (proved, audit T2.8)'
		},
		{
			id: 'eso-krom-fragment-eso',
			kind: 'fragment-of',
			from: 'eso-krom',
			to: 'eso',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Krom.lean',
					line: 210
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Krom → ESO (proved, audit T2.8)'
		},
		{
			id: 'eso-krom-translation-fotc',
			kind: 'translation',
			from: 'eso-krom',
			to: 'fo-tc',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/Krom/TransitiveClosure.lean',
					line: 336
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Krom → FO(TC) (proved, audit T2.8)'
		},
		{
			id: 'so-lfp-fragment-sol',
			kind: 'fragment-of',
			from: 'so-lfp',
			to: 'sol-frontier',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/LeastFixedPoint.lean',
					line: 298
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'SO → SO(LFP) (proved, audit T2.8)'
		},
		{
			id: 'fo-ifp-equivalent-lfp',
			kind: 'equivalent',
			from: 'fo-ifp',
			to: 'fo-lfp',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/FirstOrder/Operator/InflationaryFixedPoint.lean',
					line: 1318
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'FO(IFP) = FO(LFP) on finite structures (proved, audit T2.8)'
		},
		{
			id: 'star-free-equivalent-fo',
			kind: 'equivalent',
			from: 'star-free',
			to: 'finite-word-fo',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/SecondOrder/WordMSO/McNaughtonPapert.lean',
					line: 254
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'McNaughton–Papert: FO[<] = star-free (proved, audit T2.8)'
		},
		{
			id: 'fol-fragment-fotc',
			kind: 'fragment-of',
			from: 'fol-classical',
			to: 'fo-tc',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO ⊆ FO(TC) — standard result, not yet proved as fragment in Lean (audit T3.3)'
		},
		{
			id: 'fol-fragment-folfp',
			kind: 'fragment-of',
			from: 'fol-classical',
			to: 'fo-lfp',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO ⊆ FO(LFP) — standard result, not yet proved as fragment in Lean (audit T3.3)'
		},
		{
			id: 'fol-fragment-fopfp',
			kind: 'fragment-of',
			from: 'fol-classical',
			to: 'fo-pfp',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO ⊆ FO(PFP) — standard result, not yet proved as fragment in Lean (audit T3.3)'
		},
		{
			id: 'fol-fragment-fodtc',
			kind: 'fragment-of',
			from: 'fol-classical',
			to: 'fo-dtc',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO ⊆ FO(DTC) — standard result, not yet proved as fragment in Lean (audit T3.3)'
		},
		{
			id: 'fodtc-weaker-fotc',
			kind: 'weaker-than',
			weaker: 'fo-dtc',
			stronger: 'fo-tc',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO(DTC) ⊆ FO(TC) — standard result, not yet proved in Lean (audit T3.3). Strictness on ordered finite structures is equivalent to an open separation (L ≠ NL).'
		},
		{
			id: 'fotc-weaker-folfp',
			kind: 'weaker-than',
			weaker: 'fo-tc',
			stronger: 'fo-lfp',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO(TC) ⊆ FO(LFP) — standard result, not yet proved in Lean (audit T3.3). Strictness on ordered finite structures is equivalent to an open separation (NL ≠ P).'
		},
		{
			id: 'folfp-weaker-fopfp',
			kind: 'weaker-than',
			weaker: 'fo-lfp',
			stronger: 'fo-pfp',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO(LFP) ⊆ FO(PFP) — standard result, not yet proved in Lean (audit T3.3). Strictness on ordered finite structures is equivalent to an open separation (P ≠ PSPACE).'
		},
		{
			id: 'eso-fragment-sigma1k',
			kind: 'fragment-of',
			from: 'eso',
			to: 'sigma1-k',
			evidence: [],
			status: 'literature-only',
			reference:
				'Fagin, Generalized first-order spectra and polynomial-time recognizable sets (1974)',
			citation: {
				author: 'Fagin',
				work: 'Generalized first-order spectra and polynomial-time recognizable sets',
				year: 1974
			},
			note: 'ESO ⊆ Σ¹ₖ; ESO = Σ¹₁ at level 1 only (Fagin) — not equivalent to the whole hierarchy'
		},
		{
			id: 'fo-word-fragment-wordmso',
			kind: 'fragment-of',
			from: 'finite-word-fo',
			to: 'word-mso',
			evidence: [],
			status: 'literature-only',
			reference: 'Ebbinghaus–Flum, Finite Model Theory (1995)',
			citation: { author: 'Ebbinghaus–Flum', work: 'Finite Model Theory', year: 1995 },
			note: 'FO[<] ⊆ WordMSO — standard result, not yet proved in Lean (audit T3.3)'
		},

		{
			id: 'sep-repl-fragment-zf',
			kind: 'fragment-of',
			from: 'separation-replacement',
			to: 'zf',
			evidence: [],
			status: 'literature-only',
			reference: 'Jech, Set Theory (2003)',
			citation: { author: 'Jech', work: 'Set Theory', year: 2003 },
			note: 'Separation & Replacement are ZF axiom schemata (audit T1.2)'
		},
		{
			id: 'mll-cslib-fragment-cll',
			kind: 'fragment-of',
			from: 'mll-cslib',
			to: 'cll-cslib',
			evidence: [
				{
					repo: 'cslib',
					file: 'Cslib/Logics/LinearLogic/CLL/MLL.lean',
					line: 191
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'MLL fragment of CLL in cslib (proved, audit T1.1)'
		},
		{
			id: 'tait-proof-calculus-cpc',
			kind: 'proof-calculus-for',
			from: 'tait',
			to: 'cpc',
			evidence: [
				{
					repo: 'Foundation',
					file: 'Foundation/Propositional/Boolean/Tait.lean',
					line: 64,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Tait-style calculus for CPC (proved, audit T1.2)'
		},
		{
			id: 'relevance-lr-translation-ipc',
			kind: 'translation',
			from: 'relevance-lr',
			to: 'ipc',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Embeddings.lean',
					line: 64
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'LR→ embeds into LJ (theorem LR.toLJ, Embeddings.lean:64)'
		},
		{
			id: 'relevance-lr-translation-cpc',
			kind: 'translation',
			from: 'relevance-lr',
			to: 'cpc',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Embeddings.lean',
					line: 85
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'LR→ embeds into LK (theorem LR.toLK, Embeddings.lean:85)'
		},
		{
			id: 'mll-pre855-fragment-cll',
			kind: 'fragment-of',
			from: 'mll-pre855',
			to: 'cll-pre855',
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'MLL ⊆ LL-FO in pre-855 — standard result, separate syntax (audit T1.1)'
		},
		{
			id: 'relevance-lr-calculus-r',
			kind: 'proof-calculus-for',
			from: 'relevance-lr',
			to: 'relevance-r',
			evidence: [],
			status: 'unverified',
			reference: 'Unity repo: Relevance/Sequent.lean',
			note: 'LR→ is the sequent calculus for R→ (audit T1.2)'
		},
		{
			id: 'resolution-proof-calculus-cpc',
			kind: 'proof-calculus-for',
			from: 'resolution',
			to: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Robinson, A Machine-Oriented Logic based on the Resolution Principle (1965)',
			citation: {
				author: 'Robinson',
				work: 'A Machine-Oriented Logic based on the Resolution Principle',
				year: 1965
			},
			note: 'Resolution is a refutation-complete proof calculus for CPC unsatisfiability (Robinson 1965). Not proved in Lean.'
		},
		{
			id: 'extended-frege-proof-calculus-cpc',
			kind: 'proof-calculus-for',
			from: 'extended-frege',
			to: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Cook–Reckhow, The relative efficiency of propositional proof systems (1979)',
			citation: {
				author: 'Cook–Reckhow',
				work: 'The relative efficiency of propositional proof systems',
				year: 1979
			},
			note: 'Extended Frege is a refutation-complete proof calculus for CPC unsatisfiability (Cook–Reckhow 1979, JSL 44:36–50). Not proved in Lean.'
		},
		{
			id: 'parity-proof-calculus-cpc',
			kind: 'proof-calculus-for',
			from: 'parity-system',
			to: 'cpc',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: ParitySystem.lean',
			note: 'Parity equations form a proof calculus for CPC (audit T1.2)'
		},
		{
			id: 'stabbing-planes-proof-calculus-cpc',
			kind: 'proof-calculus-for',
			from: 'stabbing-planes',
			to: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Beame et al., Stabbing Planes (2018)',
			citation: { author: 'Beame et al.', work: 'Stabbing Planes', year: 2018 },
			note: 'Stabbing Planes is a proof calculus for CPC unsatisfiability (Beame et al., ITCS 2018). Not proved in Lean.'
		},

		{
			id: 'dialectica-interpretation-ipc',
			kind: 'interpretation',
			from: 'dialectica',
			to: 'ipc',
			evidence: [],
			status: 'literature-only',
			reference:
				'Gödel, Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes (1958)',
			citation: {
				author: 'Gödel',
				work: 'Über eine bisher noch nicht benützte Erweiterung des finiten Standpunktes',
				year: 1958
			},
			note: 'Gödel’s Dialectica interpretation (Dialectica 12:280–287) was devised for Heyting arithmetic; the Foundation node formalizes the propositional Dialectica-like version (Propositional/Dialectica). Not proved in Lean as an edge.'
		},

		{
			id: 'ill-interpretation-polycategory',
			kind: 'interpretation',
			from: 'thin-polycategory',
			to: 'ill',
			evidence: [],
			status: 'unverified',
			reference: 'Unity repo: Semantics/Polycategory.lean',
			note: 'Thin polycategories underlie unity linear logic semantics (audit T1.2)'
		},
		{
			id: 'mll-interpretation-coherence',
			kind: 'interpretation',
			from: 'coherence-space',
			to: 'mll-pre855',
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'Coherence spaces are denotational semantics for MLL (Girard 1987, Linear Logic, TCS 50). Not proved in Lean.'
		},
		{
			id: 'cll-interpretation-phase',
			kind: 'interpretation',
			from: 'cll-phase',
			to: 'cll-cslib',
			evidence: [],
			status: 'unverified',
			reference: 'cslib: PhaseSemantics/Basic.lean',
			note: 'Phase semantics for CLL in cslib (audit T1.1)'
		},
		{
			id: 'k3-nd-calculus-matrix',
			kind: 'proof-calculus-for',
			from: 'k3-nd',
			to: 'k3-matrix',
			evidence: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/NaturalDeduction/Completeness.lean',
					line: 278
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'K3 ND soundness+completeness vs matrix semantics (derivableIn_iff_valid, Completeness.lean:278)'
		},
		{
			id: 'k3-sequent-calculus-matrix',
			kind: 'proof-calculus-for',
			from: 'k3-sequent',
			to: 'k3-matrix',
			evidence: [
				{
					repo: 'manyvalued',
					file: 'Manyvalued/Logics/Kleene/SequentCalculus/Completeness.lean',
					line: 234
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'K3 sequent calculus soundness+completeness vs matrix semantics (derivableIn_iff_valid, Completeness.lean:234)'
		},
		{
			id: 'k3-signed-interpretation-matrix',
			kind: 'interpretation',
			from: 'k3-matrix',
			to: 'k3-signed',
			evidence: [],
			status: 'unverified',
			reference: 'manyvalued: SignedFormula.lean',
			note: 'Signed formulas semantics for K3 (audit T1.2)'
		},
		{
			id: 'k3-algebra-interpretation-matrix',
			kind: 'interpretation',
			from: 'k3-matrix',
			to: 'k3-algebra',
			evidence: [],
			status: 'unverified',
			reference: 'cslib: Kleene/Basic.lean',
			note: 'K3 algebraic semantics ↔ matrix semantics (audit T1.1)'
		},
		{
			id: 'k3-semantics-equivalent-matrix',
			kind: 'equivalent',
			from: 'k3-semantics',
			to: 'k3-matrix',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: Paraconsistent/TruthValue.lean',
			note: 'K3 semantics = K3 matrix (same logic, different presentation)'
		},
		{
			id: 'infinite-valued-specialization-fde',
			kind: 'specialization',
			from: 'infinite-valued',
			to: 'fde',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: InfiniteValued.lean',
			note: 'Infinite-valued logic generalizes FDE (audit T1.1)'
		},
		{
			id: 'ccs-interpretation-hml',
			kind: 'interpretation',
			from: 'ccs',
			to: 'hml',
			evidence: [],
			status: 'unverified',
			reference: 'cslib: Languages/CCS + Logics/HML',
			note: 'HML is the logic for CCS labelled transition systems (audit T1.2)'
		},
		{
			id: 'stateful-processes-interpretation-hml',
			kind: 'interpretation',
			from: 'stateful-processes',
			to: 'hml',
			evidence: [],
			status: 'unverified',
			reference: 'cslib: Languages/StatefulProcesses',
			note: 'HML for stateful process LTS (audit T1.2)'
		},
		{
			id: 'ski-translation-lambda',
			kind: 'translation',
			from: 'ski',
			to: 'untyped-lambda',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'SKI ↔ untyped lambda calculus equivalence is textbook, but no SKI→λ translation was found in cslib; previous evidence line pointed inside a proof (drift, audit follow-up).'
		},
		{
			id: 'stlc-fragment-pts',
			kind: 'fragment-of',
			from: 'stlc',
			to: 'pts',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Languages/LambdaCalculus/PureTypeSystem/LambdaCube.lean',
					line: 53,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'STLC (λ→) is a fragment of PTS / lambda cube (audit T1.2)'
		},
		{
			id: 'pca-interpretation-ski',
			kind: 'interpretation',
			from: 'partial-combinatory-algebra',
			to: 'ski',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: PartialCombinatoryAlgebra.lean',
			note: 'PCA semantics for combinatory logic (audit T1.2)'
		},
		{
			id: 'sql-interpretation-k3',
			kind: 'interpretation',
			from: 'k3-matrix',
			to: 'sql',
			evidence: [],
			status: 'unverified',
			reference: 'Wikipedia: SQL (three-valued logic, UNKNOWN)',
			note: 'SQL NULL semantics uses strong Kleene three-valued logic (audit T1.2)'
		},
		{
			id: 'cost-hoare-specialization-hoare',
			kind: 'specialization',
			from: 'cost-hoare',
			to: 'hoare',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: CostHoare.lean',
			note: 'Cost Hoare extends Hoare logic with cost annotations (audit T1.1)'
		},
		{
			id: 'program-wp-equivalent-wp',
			kind: 'equivalent',
			from: 'program-wp',
			to: 'wp-state-transition',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: Program/WP.lean + DataStructure/StateTransition',
			note: 'Program WP = state-transition WP (same weakest preconditions, audit T1.1)'
		},
		{
			id: 'wp-interpretation-hoare',
			kind: 'interpretation',
			from: 'wp-state-transition',
			to: 'hoare',
			evidence: [],
			status: 'unverified',
			reference: 'Wikipedia: Weakest preconditions (Dijkstra)',
			note: 'Hoare logic and WP calculus are equivalent formulations (audit T1.1)'
		},
		{
			id: 'imp-formulated-hoare',
			kind: 'formulated-in',
			from: 'hoare',
			to: 'imp',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: Languages/Imp + DataStructure/StateTransition/Hoare',
			note: 'Hoare logic is formulated for IMP; cslib-frontier Hoare is over generic state transitions, not IMP specifically'
		},
		{
			id: 'imp-formulated-wp',
			kind: 'formulated-in',
			from: 'wp-state-transition',
			to: 'imp',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: Languages/Imp + Computability/Program/WP',
			note: 'WP calculus is formulated for IMP-like programs; no specific theorem linked (audit follow-up)'
		},
		{
			id: 'sazonov-formulated-fol',
			kind: 'formulated-in',
			from: 'sazonov',
			to: 'fol-classical',
			evidence: [],
			status: 'unverified',
			reference: 'cslib-frontier: Sazonov.lean',
			note: 'Sazonov is a first-order theory of finite words (audit T1.2)'
		},
		{
			id: 'gl-weaker-glbeta',
			kind: 'weaker-than',
			weaker: 'prov:GL',
			stronger: 'prov:GLBeta',
			evidence: [],
			status: 'unverified',
			reference: 'Foundation: GLBeta/Trace.lean (GLα X ⪯ GLβ X for cofinite X)',
			note: 'GL ⊆ GLβ via GL ⊆ GLα{0} ⊆ GLβ — transitive, not directly proved (audit T2.7)'
		},
		{
			id: 'cll-unity-llk-translation-ill',
			kind: 'translation',
			from: 'cll-unity-llk',
			to: 'ill',
			evidence: [],
			status: 'unverified',
			reference: 'Unity repo: Logics/Calculi.lean (LLK and ILL)',
			note: 'LLK formulas embed into ILL — identity on formula type (audit T1.1)'
		},

		{
			id: 'mll-pre855-interpretation-goi',
			kind: 'interpretation',
			from: 'mll-goi',
			to: 'mll-pre855',
			evidence: [
				{
					repo: 'Foundation-pre-855',
					file: 'Foundation/LinearLogic/MLL/GoI.lean',
					line: 24,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Geometry of Interaction semantics for MLL (pre-855, audit T1.2)'
		},
		{
			id: 'relevance-r-interpretation-sugihara',
			kind: 'interpretation',
			from: 'sugihara-matrix',
			to: 'relevance-r',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Relevance/Sugihara.lean',
					line: 49
				}
			],
			status: 'lean-verified',
			reference: '',
			note: 'Lean proves soundness of Church’s R→ for the three-element Sugihara matrix (Thm.sugihara_sound, Sugihara.lean:49). This is soundness only for R→; the matrix is complete for RM (R-mingle), not R→. No R→ completeness theorem is claimed.'
		},
		{
			id: 'choreography-interpretation-ccs',
			kind: 'interpretation',
			from: 'ccs',
			to: 'choreography',
			evidence: [],
			status: 'unverified',
			reference: 'cslib: Languages/Mech/Choreography + Languages/CCS',
			note: 'Choreography and CCS are related process calculi (audit T1.2)'
		},
		{
			id: 'girardE-translation',
			kind: 'translation',
			from: 'ipc',
			to: 'ille',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 111,
					definitionOnly: true
				}
			],
			status: 'partial',
			note: 'Total Girard translation: IL → ILLᵉ, ff ↦ 0 (audit T2.4)',
			reference: ''
		},
		{
			id: 'tbangwn-translation',
			kind: 'translation',
			from: 'cpc',
			to: 'ille',
			evidence: [
				{
					repo: 'unity-of-logic',
					file: 'RequestProject/Logics/Translations.lean',
					line: 154,
					definitionOnly: true
				}
			],
			status: 'partial',
			note: 'CL → ILLᵉ via ILe.T ∘ CL.Twn (route through ILᵉ) (audit T2.4)',
			reference: ''
		},
		{
			id: 'k3-algebra-matrix-eq',
			kind: 'equivalent',
			from: 'k3-algebra',
			to: 'k3-matrix',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'K3 algebra (cslib) and K3 matrix semantics (cslib-frontier) define the same logic — cross-formalization equivalence not proved in Lean and no single literature source pinned; needs a bridge theorem or verified citation (audit follow-up).'
		},
		{
			id: 'k3-algebra-nd-eq',
			kind: 'equivalent',
			from: 'k3-algebra',
			to: 'k3-nd',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'K3 algebra (cslib) and K3 natural deduction (manyvalued) define the same logic — cross-formalization equivalence not proved in Lean; needs a bridge theorem or verified citation (audit follow-up).'
		},
		{
			id: 'k3-algebra-sequent-eq',
			kind: 'equivalent',
			from: 'k3-algebra',
			to: 'k3-sequent',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'K3 algebra (cslib) and K3 sequent calculus (manyvalued) define the same logic — cross-formalization equivalence not proved in Lean; needs a bridge theorem or verified citation (audit follow-up).'
		},
		{
			id: 'k3-semantics-signed-eq',
			kind: 'equivalent',
			from: 'k3-semantics',
			to: 'k3-signed',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'K3 formula semantics and K3 signed calculus (manyvalued) define the same logic — cross-formalization equivalence not proved in Lean; needs a bridge theorem or verified citation (audit follow-up).'
		},

		{
			id: 'modal-t-s4',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-t',
			stronger: 'modal-cube-s4',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'T ⊂ S4: S4 = T + □A → □□A'
		},
		{
			id: 'modal-s4-s5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-s4',
			stronger: 'modal-cube-s5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'S4 ⊂ S5: S5 = S4 + ◇A → □◇A'
		},
		{
			id: 'modal-d-s4',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-d',
			stronger: 'modal-cube-s4',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'D ⊂ S4: S4 = K + T + 4, and T implies D'
		},
		{
			id: 'modal-b-s5',
			kind: 'weaker-than',
			strict: true,
			weaker: 'modal-cube-b',
			stronger: 'modal-cube-s5',
			evidence: [],
			status: 'literature-only',
			reference: 'Blackburn–de Rijke–Venema, Modal Logic (2001)',
			citation: { author: 'Blackburn–de Rijke–Venema', work: 'Modal Logic', year: 2001 },
			note: 'B ⊂ S5: S5 = B + 4 (equivalently T + 5)'
		},
		{
			id: 'bst-zf',
			kind: 'weaker-than',
			weaker: 'bst',
			stronger: 'zf',
			evidence: [],
			status: 'literature-only',
			reference: 'Enderton, Elements of Set Theory (1977)',
			citation: { author: 'Enderton', work: 'Elements of Set Theory', year: 1977 },
			note: 'BST is a subtheory of ZF — its axioms are ZF axioms (Enderton 1977 presents set theory as a first-order theory). Not proved in Lean.'
		},
		{
			id: 'zf-zfc',
			kind: 'weaker-than',
			strict: true,
			weaker: 'zf',
			stronger: 'zfc',
			evidence: [],
			status: 'literature-only',
			reference: 'Jech, Set Theory (2003)',
			citation: { author: 'Jech', work: 'Set Theory', year: 2003 },
			note: 'ZF ⊂ ZFC: ZFC = ZF + AC'
		},
		{
			id: 'aca0-z2',
			kind: 'weaker-than',
			strict: true,
			weaker: 'aca0',
			stronger: 'z2',
			evidence: [],
			status: 'literature-only',
			reference: 'Simpson, Subsystems of Second Order Arithmetic (1999)',
			citation: { author: 'Simpson', work: 'Subsystems of Second Order Arithmetic', year: 1999 },
			note: 'ACA₀ ⊂ Z₂: Z₂ has full comprehension'
		},
		{
			id: 'star-autonomous-cll',
			kind: 'interpretation',
			from: 'star-autonomous',
			to: 'cll-cslib',
			evidence: [],
			status: 'literature-only',
			reference: 'Barr, *-autonomous categories (1979)',
			citation: { author: 'Barr', work: '*-autonomous categories', year: 1979 },
			note: '*-autonomous categories provide semantics for CLL (Barr 1979)'
		},
		{
			id: 'girard-quantale-cll',
			kind: 'interpretation',
			from: 'girard-quantale',
			to: 'cll-cslib',
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'Girard quantales provide semantics for CLL (not ILL)'
		},
		{
			id: 'coherence-space-cll',
			kind: 'interpretation',
			from: 'coherence-space',
			to: 'cll-cslib',
			evidence: [],
			status: 'literature-only',
			reference: 'Girard, Linear Logic (1987)',
			citation: { author: 'Girard', work: 'Linear Logic', year: 1987 },
			note: 'Coherence spaces are *-autonomous, hence model CLL (not ILL)'
		},
		{
			id: 'okada-ill',
			kind: 'interpretation',
			from: 'okada',
			to: 'ill',
			evidence: [],
			status: 'literature-only',
			reference:
				'Okada, Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic (1999)',
			citation: {
				author: 'Okada',
				work: 'Phase semantic cut-elimination and normalization proofs of first- and higher-order linear logic',
				year: 1999
			},
			note: 'Okada closed-set (phase) algebras provide residuated semantics for ILL — the algebraic core of Okada’s semantic cut-elimination proof (Okada 1999, TCS 227:333-396).'
		},
		{
			id: 'boolean-sem-cpc',
			kind: 'interpretation',
			from: 'boolean-semantics',
			to: 'cpc',
			evidence: [],
			status: 'literature-only',
			reference: 'Halmos, Lectures on Boolean Algebras (1963)',
			citation: { author: 'Halmos', work: 'Lectures on Boolean Algebras', year: 1963 },
			note: 'Boolean algebra semantics models classical propositional logic (Halmos 1963). Not proved in Lean.'
		},
		{
			id: 'bicartesian-closed-ipc',
			kind: 'interpretation',
			from: 'bicartesian-closed',
			to: 'ipc',
			evidence: [],
			status: 'literature-only',
			reference: 'Lambek–Scott, Introduction to Higher Order Categorical Logic (1986)',
			citation: {
				author: 'Lambek–Scott',
				work: 'Introduction to Higher Order Categorical Logic',
				year: 1986
			},
			note: 'Bicartesian closed categories provide semantics for IPC'
		},
		{
			id: 'kripke-sem-ipc',
			kind: 'interpretation',
			from: 'kripke-semantics',
			to: 'ipc',
			evidence: [],
			status: 'literature-only',
			reference: 'Kripke, Semantical analysis of intuitionistic logic (1965)',
			citation: {
				author: 'Kripke',
				work: 'Semantical analysis of intuitionistic logic',
				year: 1965
			},
			note: 'Kripke models provide semantics for intuitionistic logic'
		},
		{
			id: 'relation-algebra-modal',
			kind: 'interpretation',
			from: 'relation-algebra',
			to: 'modal-cube-k',
			evidence: [],
			status: 'literature-only',
			reference: 'Jónsson–Tarski, Boolean Algebras with Operators, Part I (1951)',
			citation: {
				author: 'Jónsson–Tarski',
				work: 'Boolean Algebras with Operators, Part I',
				year: 1951
			},
			note: 'Relation algebras provide algebraic semantics for modal logic'
		},
		{
			id: 'sigma-three-qbf',
			kind: 'fragment-of',
			from: 'sigma-three',
			to: 'qbf',
			evidence: [],
			status: 'unverified',
			reference: '',
			note: 'Σ₃/Π₃ code is a normal-form measure, not a QBF fragment — this edge asserts a relation the audit disputes. Kept unverified pending removal or correction (audit follow-up).'
		},
		{
			id: 'linear-equational-proof-calculus',
			kind: 'proof-calculus-for',
			from: 'linear-equational',
			to: 'cpc',
			evidence: [
				{
					repo: 'cslib-frontier',
					file: 'CslibFrontier/Logics/Propositional/LinearEquationalCalculus.lean',
					line: 150,
					definitionOnly: true
				}
			],
			status: 'partial',
			reference: '',
			note: 'Linear equational calculus rules (LinearEquationalCalculus.lean:150) form a proof calculus for linear equations over semirings; CPC-unsat refutation not proved in Lean — definition-level only.'
		}
	]
} satisfies LogicCatalog;

export default catalog;
