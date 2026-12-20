/**
 * Tests for the logic catalog, validator, and zoo builder.
 * Run with: bun test scripts/
 */
import { describe, expect, test } from 'bun:test';
import catalog from './logic-catalog';
import { buildZooPayloadFromCatalog } from './catalog-zoo-builder';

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
			expect(node.implementations.length).toBeGreaterThan(0);
		}
	});

	test('all relation endpoints reference existing nodes', () => {
		const nodeIds = new Set(catalog.nodes.map((n) => n.id));
		for (const rel of catalog.relations) {
			// Skip rejected relations — their endpoints may reference removed nodes
			if (rel.status === 'rejected') continue;
			const from = rel.weaker ?? rel.from;
			const to = rel.stronger ?? rel.to;
			expect(from).toBeDefined();
			expect(to).toBeDefined();
			expect(nodeIds.has(from!)).toBe(true);
			expect(nodeIds.has(to!)).toBe(true);
		}
	});

	test('verified relations have evidence', () => {
		for (const rel of catalog.relations) {
			if (rel.status === 'verified') {
				expect(rel.evidence.length).toBeGreaterThan(0);
			}
		}
	});

	test('strength relations use weaker/stronger fields', () => {
		for (const rel of catalog.relations) {
			if (rel.kind === 'weaker-than' || rel.kind === 'strictly-weaker-than') {
				expect(rel.weaker).toBeDefined();
				expect(rel.stronger).toBeDefined();
				expect(rel.from).toBeUndefined();
				expect(rel.to).toBeUndefined();
			} else {
				expect(rel.from).toBeDefined();
				expect(rel.to).toBeDefined();
			}
		}
	});

	test('no self-loops in non-rejected relations', () => {
		for (const rel of catalog.relations) {
			if (rel.status === 'rejected') continue;
			const from = rel.weaker ?? rel.from;
			const to = rel.stronger ?? rel.to;
			expect(from).not.toBe(to);
		}
	});
});

describe('Zoo Builder', () => {
	const payload = buildZooPayloadFromCatalog(catalog);

	test('generates nodes from catalog', () => {
		expect(payload.nodes.length).toBeGreaterThan(0);
	});

	test('only verified relations appear in active edges', () => {
		for (const edge of payload.edges) {
			expect(edge.status).toBe('verified');
		}
	});

	test('rejected relations appear in audit edges', () => {
		const auditEdges = payload.auditEdges ?? [];
		expect(auditEdges.length).toBeGreaterThan(0);
		for (const edge of auditEdges) {
			expect(edge.status).toBe('rejected');
		}
	});

	test('active edges have evidence', () => {
		for (const edge of payload.edges) {
			expect(edge.evidence).toBeDefined();
			expect(edge.evidence!.length).toBeGreaterThan(0);
		}
	});

	test('node repos are derived from implementations', () => {
		for (const node of payload.nodes) {
			expect(node.repos.length).toBeGreaterThan(0);
		}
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

	test('provability nodes have specific declarations', () => {
		const gl = catalog.nodes.find((n) => n.id === 'prov:GL');
		expect(gl).toBeDefined();
		expect(gl!.implementations[0].declaration).toBe('Logic.GL');

		const glBeta = catalog.nodes.find((n) => n.id === 'prov:GLBeta');
		expect(glBeta).toBeDefined();
		expect(glBeta!.implementations[0].declaration).toBe('Logic.GLBeta');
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
