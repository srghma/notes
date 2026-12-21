import { describe, expect, test } from 'vitest';
import catalog from '../src/lib/data/logic-catalog';
import rawTreeData from '../src/lib/data/projects-with-logics-dirs-and-files';
import rawInfoData from '../src/lib/data/projects-with-logics-dirs-and-files-info';
import rawZooData from '../src/lib/data/logic-zoo-graph';
import { buildZooPayloadFromCatalog, nodeCluster } from '../scripts/catalog-zoo-builder';
import {
	catalogEvidenceReferenceProblems,
	catalogImplementationDeclarationProblems,
	catalogImplementationProblems,
	getCatalogFileEntry,
	infoCatalogRepoProblems
} from '../src/lib/utils/catalog-consistency';

describe('catalog consistency', () => {
	test('catalog cluster metadata agrees with the family mapping', () => {
		const mismatches = catalog.nodes
			.filter((node) => node.cluster !== nodeCluster(node.family))
			.map((node) => ({
				id: node.id,
				family: node.family,
				actual: node.cluster,
				expected: nodeCluster(node.family)
			}));
		expect(mismatches).toEqual([]);
	});

	test('logic implementation files are indexed in the scanned tree', () => {
		expect(catalogImplementationProblems(catalog, rawTreeData)).toEqual([]);
	});

	test('implementation lines point to Lean declarations or anonymous instances', () => {
		expect(catalogImplementationDeclarationProblems(catalog)).toEqual([]);
	});

	test('evidence references exist and identify Lean declarations', () => {
		expect(catalogEvidenceReferenceProblems(catalog)).toEqual([]);
	});

	test('evidence validation rejects out-of-range lines', () => {
		const broken = structuredClone(catalog);
		const relation = broken.relations.find((candidate) => candidate.evidence.length > 0)!;
		relation.evidence[0].line = Number.MAX_SAFE_INTEGER;
		expect(catalogEvidenceReferenceProblems(broken)).toEqual([
			expect.objectContaining({
				relationId: relation.id,
				severity: 'error',
				message: expect.stringContaining('out of range')
			})
		]);
	});

	test('evidence validation flags non-declaration lines without hiding them', () => {
		const broken = structuredClone(catalog);
		const relation = broken.relations.find((candidate) => candidate.evidence.length > 0)!;
		relation.evidence[0] = {
			repo: 'cslib-frontier',
			file: 'CslibFrontier/Logics/BoundedArithmetic/VPV.lean',
			line: 1,
			definitionOnly: true
		};
		expect(catalogEvidenceReferenceProblems(broken)).toEqual([
			expect.objectContaining({
				relationId: relation.id,
				severity: 'warning',
				message: expect.stringContaining('not a declaration line')
			})
		]);
	});

	test('direct matrix rows and catalog nodes agree on repositories', () => {
		expect(infoCatalogRepoProblems(rawInfoData, catalog)).toEqual([]);
	});

	test('pre-855 classical FOL is represented in both the matrix and catalog', () => {
		const row = rawInfoData.logics.find((logic) => logic.id === 'fol-classical');
		const node = catalog.nodes.find((candidate) => candidate.id === 'fol-classical');
		expect(row?.repos['Foundation-pre-855'].present).toBe(true);
		expect(
			node?.implementations.some((implementation) => implementation.repo === 'Foundation-pre-855')
		).toBe(true);
	});

	test('implementation references identify the defining declarations', () => {
		const expected = [
			{ nodeId: 'bounded-arith-vpv', repo: 'cslib-frontier', declaration: 'VPVModel' },
			{ nodeId: 'nullstellensatz', repo: 'cslib-frontier', declaration: 'IsProof' },
			{ nodeId: 'pcr', repo: 'cslib-frontier', declaration: 'axioms' },
			{ nodeId: 'arith:𝝮₁', repo: 'Foundation', declaration: 'Omega1' },
			{ nodeId: 'arith:𝗜𝚺₀ ∪ 𝝮₁', repo: 'Foundation', declaration: '𝝮₁' }
		] as const;
		for (const { nodeId, repo, declaration } of expected) {
			const node = catalog.nodes.find((candidate) => candidate.id === nodeId);
			const implementation = node?.implementations.find((candidate) => candidate.repo === repo);
			expect(implementation, nodeId).toBeDefined();
			if (!implementation) continue;
			const entry = getCatalogFileEntry(implementation.repo, implementation.file);
			expect(entry.lines[implementation.line - 1], `${nodeId} at ${implementation.line}`).toContain(
				declaration
			);
		}
	});

	test('checked-in zoo payload matches the catalog builder', () => {
		const generated = buildZooPayloadFromCatalog(catalog);
		expect({ nodes: generated.nodes, edges: generated.edges }).toEqual({
			nodes: rawZooData.nodes,
			edges: rawZooData.edges
		});
	});
});
