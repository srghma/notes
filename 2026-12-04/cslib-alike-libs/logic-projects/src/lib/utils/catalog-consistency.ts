import { join } from 'node:path';
import { FOUNDATION_PRE_855_ROOT, LEAN_PROJECTS_ROOT, UNITY_LOGIC_REPO_ROOT } from '../../config';
import { REPO_IDS } from '../data/types';
import type {
	DirNode,
	FileEntry,
	LogicCatalog,
	LogicInfoPayload,
	RepoId,
	ScannedProjectsPayload
} from '../data/types';
import { LEAN_ANON_INSTANCE_RE, LEAN_DECL_RE } from './regexps';
import { createFileScanner } from './validation';

export const CATALOG_REPO_ROOTS: Record<RepoId, string> = {
	CSwL: join(LEAN_PROJECTS_ROOT, 'CSwL'),
	Foundation: join(LEAN_PROJECTS_ROOT, 'Foundation'),
	'Foundation-pre-855': FOUNDATION_PRE_855_ROOT,
	alc: join(LEAN_PROJECTS_ROOT, 'alc'),
	cslib: join(LEAN_PROJECTS_ROOT, 'cslib'),
	'cslib-frontier': join(LEAN_PROJECTS_ROOT, 'cslib-frontier'),
	manyvalued: join(LEAN_PROJECTS_ROOT, 'manyvalued'),
	'unity-of-logic': UNITY_LOGIC_REPO_ROOT
};

const { getFileEntry } = createFileScanner(CATALOG_REPO_ROOTS);
export { getFileEntry as getCatalogFileEntry };

export interface CatalogDeclarationProblem {
	nodeId: string;
	message: string;
}

/**
 * Check that implementation references point at Lean declarations rather than
 * comments, documentation, blank lines, or proof steps. Anonymous instances are
 * declarations too, but are intentionally not added to the generated tree.
 */
export function catalogImplementationDeclarationProblems(
	catalog: LogicCatalog
): CatalogDeclarationProblem[] {
	const problems: CatalogDeclarationProblem[] = [];
	for (const node of catalog.nodes) {
		if (node.kind === 'tool') continue;
		for (const implementation of node.implementations) {
			const entry = getFileEntry(implementation.repo, implementation.file);
			if (!entry.exists || implementation.line < 1 || implementation.line > entry.lines.length) {
				// File and line-range errors are reported by the CLI validator.
				continue;
			}
			const line = entry.lines[implementation.line - 1].trim();
			if (LEAN_DECL_RE.test(line) || LEAN_ANON_INSTANCE_RE.test(line)) continue;
			const location = `${implementation.repo}/${implementation.file}:${implementation.line}`;
			problems.push({
				nodeId: node.id,
				message: `Implementation ${node.id} at ${location} does not point to a Lean declaration (found: ${line || '<empty line>'})`
			});
		}
	}
	return problems;
}

export interface CatalogEvidenceReferenceProblem {
	relationId: string;
	message: string;
	severity: 'error' | 'warning';
}

/** Check that evidence files and lines exist and identify Lean declarations. */
export function catalogEvidenceReferenceProblems(
	catalog: LogicCatalog
): CatalogEvidenceReferenceProblem[] {
	const problems: CatalogEvidenceReferenceProblem[] = [];
	for (const relation of catalog.relations) {
		for (const evidence of relation.evidence) {
			const entry = getFileEntry(evidence.repo, evidence.file);
			const location = `${evidence.repo}/${evidence.file}:${evidence.line}`;
			if (!entry.exists) {
				problems.push({
					relationId: relation.id,
					severity: 'error',
					message: `Evidence ${relation.id} file not found: ${evidence.repo}/${evidence.file}`
				});
				continue;
			}
			if (evidence.line < 1 || evidence.line > entry.lines.length) {
				problems.push({
					relationId: relation.id,
					severity: 'error',
					message: `Evidence ${relation.id} line out of range: ${location} (file has ${entry.lines.length} lines)`
				});
				continue;
			}
			const line = entry.lines[evidence.line - 1].trim();
			if (line === '') continue; // The CLI reports empty evidence lines separately.
			if (!LEAN_DECL_RE.test(line) && !LEAN_ANON_INSTANCE_RE.test(line)) {
				problems.push({
					relationId: relation.id,
					severity: 'warning',
					message: `Evidence ${location} for relation ${relation.id} is not a declaration line (proof step or continuation — verify the line still shows the claimed fact)`
				});
			}
		}
	}
	return problems;
}

export interface CatalogImplementationProblem {
	nodeId: string;
	message: string;
}

/** Check that catalog implementation files are represented in the generated tree. */
export function catalogImplementationProblems(
	catalog: LogicCatalog,
	treeData: ScannedProjectsPayload
): CatalogImplementationProblem[] {
	const files = new Map<string, FileEntry>();
	for (const repo of REPO_IDS) {
		const walk = (dirs: DirNode[]): void => {
			for (const dir of dirs) {
				for (const file of dir.files) files.set(`${repo}:${file.relPath}`, file);
				walk(dir.dirs);
			}
		};
		walk(treeData.repos[repo].logicRoots);
	}

	const problems: CatalogImplementationProblem[] = [];
	for (const node of catalog.nodes) {
		// Tool sources (for example Zoo) are not logic-tree roots. They are
		// validated against their actual source files by the catalog CLI.
		if (node.kind === 'tool') continue;
		for (const implementation of node.implementations) {
			const key = `${implementation.repo}:${implementation.file}`;
			const file = files.get(key);
			const location = `${implementation.repo}/${implementation.file}:${implementation.line}`;
			if (!file) {
				problems.push({
					nodeId: node.id,
					message: `Implementation ${node.id} at ${location} is not present in the scanned tree`
				});
				continue;
			}
		}
	}
	return problems;
}

export interface InfoCatalogRepoProblem {
	logicId: string;
	message: string;
}

// These rows describe several related systems rather than one dedicated
// catalog node, so their repository sets are not expected to be identical.
const NON_DIRECT_REPO_ROWS = new Set(['bounded-arith-vpv']);

/**
 * For matrix rows that have a direct catalog node, require the matrix's present
 * repositories and the node's implementation repositories to agree. Split rows
 * are checked by their explicit graph-coverage mapping instead.
 */
export function infoCatalogRepoProblems(
	infoData: LogicInfoPayload,
	catalog: LogicCatalog
): InfoCatalogRepoProblem[] {
	const nodes = new Map(catalog.nodes.map((node) => [node.id, node]));
	const problems: InfoCatalogRepoProblem[] = [];
	for (const logic of infoData.logics) {
		const node = nodes.get(logic.id);
		if (!node || NON_DIRECT_REPO_ROWS.has(logic.id)) continue;
		// Partial matrix cells often describe connectives subsumed by a larger
		// system, not a dedicated implementation of this catalog node.
		const infoRepos = REPO_IDS.filter(
			(repo) => logic.repos[repo].present && logic.repos[repo].status !== 'partial'
		).sort();
		const catalogRepos = [
			...new Set(node.implementations.map((implementation) => implementation.repo))
		].sort();
		if (JSON.stringify(infoRepos) !== JSON.stringify(catalogRepos)) {
			problems.push({
				logicId: logic.id,
				message: `Matrix row ${logic.id} has present repos [${infoRepos.join(', ')}], but catalog node has [${catalogRepos.join(', ')}]`
			});
		}
	}
	return problems;
}
