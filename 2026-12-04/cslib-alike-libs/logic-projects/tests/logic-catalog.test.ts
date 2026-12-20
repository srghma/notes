/**
 * Tests for the logic catalog, validator, zoo builder, and layout utilities.
 * Run with: bun test scripts/
 */
import { describe, expect, test } from 'vitest';
import catalog from '../src/lib/data/logic-catalog';
import { buildZooPayloadFromCatalog } from '../scripts/catalog-zoo-builder';
import { isStrengthRelation } from '../src/lib/data/types';
import type { LogicCatalog, LogicZooPayload, ZooCluster } from '../src/lib/data/types';
import {
	validateAllCrossFile,
	validateRepoConsistency,
	validateZooEdgeEndpoints,
	validateZooNodeUniqueness,
	validateZooEdgeUniqueness
} from '../src/lib/utils/cross-validation';
import rawTreeData from '../src/lib/data/projects-with-logics-dirs-and-files';
import rawInfoData from '../src/lib/data/projects-with-logics-dirs-and-files-info';
import type { ScannedProjectsPayload, LogicInfoPayload } from '../src/lib/data/types';

describe('Logic Catalog', () => {
	test('has unique node ids', () => {
		const ids = catalog.nodes.map((n) => n.id);
		const unique = new Set(ids);
		expect(unique.size).toBe(ids.length);
	});

	test('has unique relation ids', () => {
		const ids = catalog.relations.map((r) => r.id);
		const unique = new Set(ids);
		expect(unique.size).toBe(ids.length);
	});

	test('all nodes have at least one implementation', () => {
		for (const node of catalog.nodes) {
			// Framework nodes (complexity classes, etc.) may legitimately have no implementations
			if (node.kind === 'framework' && node.id.startsWith('cx-')) continue;
			// Nodes intentionally without a Lean implementation (literature-only nodes)
			if (node.noLeanImplementation) continue;
			expect(node.implementations.length).toBeGreaterThan(0);
		}
	});

	test('all relation endpoints reference existing nodes', () => {
		const nodeIds = new Set(catalog.nodes.map((n) => n.id));
		for (const rel of catalog.relations) {
			const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
			const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
			expect(nodeIds.has(from)).toBe(true);
			expect(nodeIds.has(to)).toBe(true);
		}
	});

	test('lean-verified relations have evidence', () => {
		for (const rel of catalog.relations) {
			if (rel.status === 'lean-verified') {
				expect(rel.evidence.length).toBeGreaterThan(0);
			}
		}
	});

	test('strict Lean/partial relations record strictness provenance', () => {
		for (const rel of catalog.relations) {
			if (
				isStrengthRelation(rel) &&
				rel.strict === true &&
				(rel.status === 'lean-verified' || rel.status === 'partial')
			) {
				expect(rel.strictStatus, rel.id).toBeDefined();
			}
		}
	});

	test('no Troelstra–van Dalen Proof Theory 1977 citation remains', () => {
		for (const rel of catalog.relations) {
			expect(rel.reference).not.toContain('Troelstra–van Dalen, Proof Theory (1977)');
			expect(rel.citation).not.toMatchObject({
				author: 'Troelstra–van Dalen',
				work: 'Proof Theory',
				year: 1977
			});
		}
	});

	test('strength relations use weaker/stronger fields', () => {
		for (const rel of catalog.relations) {
			if (isStrengthRelation(rel)) {
				expect(rel.weaker).toBeDefined();
				expect(rel.stronger).toBeDefined();
			} else {
				expect(rel.from).toBeDefined();
				expect(rel.to).toBeDefined();
			}
		}
	});

	test('no self-loops in relations', () => {
		for (const rel of catalog.relations) {
			const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
			const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
			expect(from).not.toBe(to);
		}
	});
});

describe('Zoo Builder', () => {
	const payload = buildZooPayloadFromCatalog(catalog);

	test('generates nodes from catalog', () => {
		expect(payload.nodes.length).toBeGreaterThan(0);
	});

	test('only known relation statuses appear in active edges', () => {
		for (const edge of payload.edges) {
			expect(['lean-verified', 'partial', 'literature-only', 'unverified']).toContain(edge.status);
		}
	});

	test('active edges have evidence or reference', () => {
		for (const edge of payload.edges) {
			if (edge.status === 'lean-verified') {
				expect(edge.evidence).toBeDefined();
				expect(edge.evidence!.length).toBeGreaterThan(0);
			} else if (edge.status === 'literature-only') {
				expect(edge.reference).toBeDefined();
			}
		}
	});

	test('node repos are derived from implementations', () => {
		for (const node of payload.nodes) {
			// Framework nodes (complexity classes, etc.) may legitimately have no repos
			if (node.kind === 'framework' && node.id.startsWith('cx-')) continue;
			// Nodes intentionally without a Lean implementation (literature-only nodes)
			if (node.noLeanImplementation) continue;
			expect(node.repos.length).toBeGreaterThan(0);
		}
	});

	test('all clusters have nodes', () => {
		const expectedClusters: ZooCluster[] = [
			'arithmetic',
			'propositional-linear',
			'fol-sol-hol',
			'modal-provability',
			'temporal-manyvalued'
		];
		const clusterCounts = new Map<ZooCluster, number>();
		for (const node of payload.nodes) {
			clusterCounts.set(node.cluster, (clusterCounts.get(node.cluster) ?? 0) + 1);
		}
		for (const cluster of expectedClusters) {
			expect(clusterCounts.get(cluster)).toBeGreaterThan(0);
		}
	});

	test('FOL/SOL cluster has nodes', () => {
		const folSolNodes = payload.nodes.filter((n) => n.cluster === 'fol-sol-hol');
		expect(folSolNodes.length).toBeGreaterThan(0);
		// Verify specific known FOL/SOL nodes exist
		const nodeIds = new Set(folSolNodes.map((n) => n.id));
		expect(nodeIds.has('fol-classical')).toBe(true);
		expect(nodeIds.has('ifol')).toBe(true);
		expect(nodeIds.has('sol-foundation')).toBe(true);
		expect(nodeIds.has('sol-frontier')).toBe(true);
		expect(nodeIds.has('sol-pre855')).toBe(true);
		// hol removed as pedagogical (audit T4.1)
	});

	test('every node has a valid cluster', () => {
		const validClusters: ZooCluster[] = [
			'arithmetic',
			'propositional-linear',
			'fol-sol-hol',
			'modal-provability',
			'temporal-manyvalued'
		];
		for (const node of payload.nodes) {
			expect(validClusters).toContain(node.cluster);
		}
	});

	test('all edges reference existing nodes', () => {
		const nodeIds = new Set(payload.nodes.map((n) => n.id));
		for (const edge of payload.edges) {
			expect(nodeIds.has(edge.from)).toBe(true);
			expect(nodeIds.has(edge.to)).toBe(true);
		}
	});
});

describe('Cluster Mapping', () => {
	const payload = buildZooPayloadFromCatalog(catalog);

	test('first-second-order family maps to fol-sol-hol cluster', () => {
		const folSolCatalogNodes = catalog.nodes.filter((n) => n.family === 'first-second-order');
		expect(folSolCatalogNodes.length).toBeGreaterThan(0);

		for (const catNode of folSolCatalogNodes) {
			const zooNode = payload.nodes.find((n) => n.id === catNode.id);
			if (zooNode) {
				expect(zooNode.cluster).toBe('fol-sol-hol');
			}
		}
	});

	test('program-arithmetic family maps to arithmetic cluster', () => {
		const arithCatalogNodes = catalog.nodes.filter((n) => n.family === 'program-arithmetic');
		expect(arithCatalogNodes.length).toBeGreaterThan(0);

		for (const catNode of arithCatalogNodes) {
			const zooNode = payload.nodes.find((n) => n.id === catNode.id);
			if (zooNode) {
				expect(zooNode.cluster).toBe('arithmetic');
			}
		}
	});

	test('propositional and linear families map to propositional-linear cluster', () => {
		const propLinearNodes = catalog.nodes.filter(
			(n) => n.family === 'propositional' || n.family === 'linear'
		);
		expect(propLinearNodes.length).toBeGreaterThan(0);

		for (const catNode of propLinearNodes) {
			const zooNode = payload.nodes.find((n) => n.id === catNode.id);
			if (zooNode) {
				expect(zooNode.cluster).toBe('propositional-linear');
			}
		}
	});
});

describe('Edge counts', () => {
	const payload = buildZooPayloadFromCatalog(catalog);

	test('total edges equal catalog relations with valid endpoints', () => {
		const nodeIds = new Set(payload.nodes.map((n) => n.id));
		let expectedCount = 0;
		for (const rel of catalog.relations) {
			const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
			const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
			if (nodeIds.has(from) && nodeIds.has(to)) {
				expectedCount++;
			}
		}
		expect(payload.edges.length).toBe(expectedCount);
	});
});

describe('Catalog content invariants', () => {
	test('arithmetic nodes have correct repo assignments', () => {
		// Theories not in pre-855 should only have Foundation impls
		const foundationOnly = ['arith:𝗥', 'arith:𝗕𝚺0', 'arith:𝗘𝗔', 'arith:𝗜𝚫₀'];
		for (const id of foundationOnly) {
			const node = catalog.nodes.find((n) => n.id === id);
			if (node) {
				const repos = new Set(node.implementations.map((i) => i.repo));
				expect(repos.has('Foundation-pre-855')).toBe(false);
			}
		}
	});

	test('provability nodes exist with implementations', () => {
		const gl = catalog.nodes.find((n) => n.id === 'prov:GL');
		expect(gl).toBeDefined();
		expect(gl!.implementations.length).toBeGreaterThan(0);

		const glBeta = catalog.nodes.find((n) => n.id === 'prov:GLBeta');
		expect(glBeta).toBeDefined();
		expect(glBeta!.implementations.length).toBeGreaterThan(0);
	});

	test('split nodes exist', () => {
		const expectedIds = [
			'fo-lfp',
			'fo-ifp',
			'fo-pfp',
			'fo-tc',
			'fo-dtc',
			'fo-k',
			'c-k',
			'eso',
			'so-lfp',
			'eso-horn',
			'eso-krom',
			'sigma1-k',
			'finite-word-fo',
			'star-free',
			's1s',
			'cll-cslib',
			'cll-phase',
			'cll-pre855',
			'cll-unity-llk',
			'mll-cslib',
			'mll-pre855',
			'mll-goi',
			'k3-algebra',
			'k3-matrix',
			'k3-semantics',
			'k3-signed',
			'k3-nd',
			'k3-sequent',
			'fde',
			'infinite-valued',
			'hoare',
			'cost-hoare',
			'wp-state-transition',
			'program-wp',
			'modal-cube-k',
			'modal-cube-t',
			'modal-cube-b',
			'modal-cube-d',
			'modal-cube-s4',
			'modal-cube-s5',
			'bst',
			'zermelo',
			'zf',
			'zfc',
			'zermelo-pre855',
			'zf-pre855',
			'z2',
			'aca0'
		];
		const nodeIds = new Set(catalog.nodes.map((n) => n.id));
		for (const id of expectedIds) {
			expect(nodeIds.has(id)).toBe(true);
		}
	});

	test('removed merged nodes do not exist', () => {
		const removedIds = ['fo-lfp-tc', 'fo-finite-var', 'k3', 'lp-fde', 'hoare-wp', 'cll', 'mll'];
		const nodeIds = new Set(catalog.nodes.map((n) => n.id));
		for (const id of removedIds) {
			expect(nodeIds.has(id)).toBe(false);
		}
	});
});

describe('New features', () => {
	test('unverified tier exists in schema', () => {
		// The unverified tier is a valid RelationStatus value
		const validStatuses: string[] = [
			'lean-verified',
			'partial',
			'literature-only',
			'unverified',
			'unsupported'
		];
		for (const rel of catalog.relations) {
			expect(validStatuses).toContain(rel.status);
		}
	});

	test('PL pair nodes exist', () => {
		const nodeIds = new Set(catalog.nodes.map((n) => n.id));
		const plNodes = [
			'pl-pa-ta',
			'pl-pa-pa-con',
			'pl-pa-pa-incon',
			'pl-isigma1-con',
			'pl-isigma1-rfn'
		];
		for (const id of plNodes) {
			expect(nodeIds.has(id)).toBe(true);
		}
	});

	test('PL pair edges point to PL nodes', () => {
		const plNodeIds = new Set([
			'pl-pa-ta',
			'pl-pa-pa-con',
			'pl-pa-pa-incon',
			'pl-isigma1-con',
			'pl-isigma1-rfn'
		]);
		for (const rel of catalog.relations) {
			if (rel.kind === 'provability-logic-of' && !isStrengthRelation(rel)) {
				// At least one provability-logic-of edge should target a PL node
			}
		}
		const plTargets = catalog.relations
			.filter((r) => r.kind === 'provability-logic-of' && !isStrengthRelation(r))
			.map((r) => r.to)
			.filter((to) => plNodeIds.has(to));
		expect(plTargets.length).toBeGreaterThanOrEqual(5);
	});

	test('p-simulation edges exist for proof systems', () => {
		const psimEdges = catalog.relations.filter((r) => r.kind === 'p-simulates');
		expect(psimEdges.length).toBeGreaterThanOrEqual(6);
	});

	test('strictness edges separate from translations', () => {
		// zoo-34/36 are translations, modal-strict-fol/btl-strict-fol are strictness
		const translation34 = catalog.relations.find((r) => r.id === 'zoo-34');
		const strictModal = catalog.relations.find((r) => r.id === 'modal-strict-fol');
		expect(translation34?.kind).toBe('translation');
		expect(strictModal?.kind).toBe('weaker-than');
		if (strictModal && isStrengthRelation(strictModal)) {
			expect(strictModal.strict).toBe(true);
		}
	});

	test('glivenko-translation kind is used correctly', () => {
		const glivenko = catalog.relations.find((r) => r.id === 'glivenko-cpc-ipc');
		expect(glivenko?.kind).toBe('glivenko-translation');
		expect(glivenko?.status).toBe('lean-verified');
		if (glivenko && !isStrengthRelation(glivenko)) {
			expect(glivenko.from).toBe('cpc');
			expect(glivenko.to).toBe('ipc');
		}
	});
});

describe('Cross-file validation', () => {
	const treeData = rawTreeData as ScannedProjectsPayload;
	const infoData = rawInfoData as LogicInfoPayload;
	const zooData = buildZooPayloadFromCatalog(catalog);

	test('real data passes all cross-file checks', () => {
		expect(() => validateAllCrossFile(treeData, infoData, zooData)).not.toThrow();
	});

	test('repo consistency: zoo node with unknown repo throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			nodes: [
				...zooData.nodes,
				{
					id: 'test-node',
					label: 'Test',
					subtitle: 'Test',
					family: 'propositional',
					cluster: 'propositional-linear',
					repos: ['nonexistent-repo' as never],
					sourceNote: 'test',
					kind: 'logic'
				}
			]
		};
		expect(() => validateRepoConsistency(treeData, infoData, badZoo)).toThrow(/not in treeData/);
	});

	test('repo consistency: missing repo in treeData throws', () => {
		const badTree: ScannedProjectsPayload = {
			...treeData,
			repos: Object.fromEntries(Object.entries(treeData.repos).filter(([k]) => k !== 'CSwL'))
		};
		expect(() => validateRepoConsistency(badTree, infoData, zooData)).toThrow(/missing repo/);
	});

	test('edge endpoints: dangling from-node throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			edges: [
				...zooData.edges,
				{
					id: 'bad-edge',
					from: 'nonexistent-node',
					to: zooData.nodes[0].id,
					type: 'sub',
					source: 'cross-library',
					label: 'sub',
					note: 'test',
					status: 'lean-verified',
					evidence: [],
					reference: ''
				}
			]
		};
		expect(() => validateZooEdgeEndpoints(badZoo)).toThrow(/unknown from-node/);
	});

	test('edge endpoints: dangling to-node throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			edges: [
				...zooData.edges,
				{
					id: 'bad-edge',
					from: zooData.nodes[0].id,
					to: 'nonexistent-node',
					type: 'sub',
					source: 'cross-library',
					label: 'sub',
					note: 'test',
					status: 'lean-verified',
					evidence: [],
					reference: ''
				}
			]
		};
		expect(() => validateZooEdgeEndpoints(badZoo)).toThrow(/unknown to-node/);
	});

	test('node uniqueness: duplicate node id throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			nodes: [...zooData.nodes, zooData.nodes[0]]
		};
		expect(() => validateZooNodeUniqueness(badZoo)).toThrow(/duplicate zoo node id/);
	});

	test('edge uniqueness: duplicate edge id throws', () => {
		const badZoo: LogicZooPayload = {
			...zooData,
			edges: [...zooData.edges, zooData.edges[0]]
		};
		expect(() => validateZooEdgeUniqueness(badZoo)).toThrow(/duplicate zoo edge id/);
	});
});
