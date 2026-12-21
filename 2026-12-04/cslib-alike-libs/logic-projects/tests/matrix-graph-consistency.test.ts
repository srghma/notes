import { describe, expect, test } from 'vitest';
import catalog from '../src/lib/data/logic-catalog';
import rawInfoData from '../src/lib/data/projects-with-logics-dirs-and-files-info';
import rawTreeData from '../src/lib/data/projects-with-logics-dirs-and-files';
import { buildZooPayloadFromCatalog } from '../scripts/catalog-zoo-builder';
import {
	validateInfoGrammarLinks,
	validateMatrixCoverage
} from '../src/lib/utils/cross-validation';

describe('matrix/graph consistency', () => {
	const zoo = buildZooPayloadFromCatalog(catalog);

	test('the HOL matrix row has its pedagogical graph node', () => {
		expect(rawInfoData.logics.some((logic) => logic.id === 'hol')).toBe(true);
		const holNode = zoo.nodes.find((node) => node.id === 'hol-cswl-sttt');
		expect(holNode).toBeDefined();
		expect(holNode?.kind).toBe('pedagogical');
		expect(holNode?.repos).toEqual(['CSwL']);
	});

	test('all matrix rows have graph coverage or an explicit exclusion', () => {
		expect(() => validateMatrixCoverage(rawInfoData, zoo)).not.toThrow();
	});

	test('coverage validation rejects a missing HOL node', () => {
		const withoutHol = { ...zoo, nodes: zoo.nodes.filter((node) => node.id !== 'hol-cswl-sttt') };
		expect(() => validateMatrixCoverage(rawInfoData, withoutHol)).toThrow(/hol/);
	});

	test('matrix grammar links resolve to scanned declarations', () => {
		expect(() => validateInfoGrammarLinks(rawInfoData, rawTreeData)).not.toThrow();
	});
});
