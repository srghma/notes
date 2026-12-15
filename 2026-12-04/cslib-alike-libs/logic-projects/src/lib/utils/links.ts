import type {
	DirNode,
	FileEntry,
	GrammarLink,
	LinkMode,
	RepoId,
	RepoTree,
	ScannedProjectsPayload
} from '#lib/data/types';

export const REPO_ORDER: RepoId[] = [
	'CSwL',
	'Foundation',
	'alc',
	'cslib',
	'cslib-frontier',
	'manyvalued'
];

export function buildGrammarHref(
	repo: RepoTree | undefined,
	grammar: GrammarLink,
	mode: LinkMode
): string {
	const file = grammar.file.replace(/^\/+/, '');
	const line = Math.max(1, grammar.line || 1);

	if (mode === 'vscode' && repo?.rootPath) {
		return `vscode://file/${repo.rootPath}/${file}:${line}`;
	}

	const base = repo?.remoteUrl || fallbackRemote(repo?.id);
	const branch = repo?.branch || 'main';
	return `${base}/blob/${branch}/${file}#L${line}`;
}

export function buildFileHref(
	repo: RepoTree | undefined,
	relPath: string,
	line = 1,
	mode: LinkMode = 'github'
): string {
	const clean = relPath.replace(/^\/+/, '');
	if (mode === 'vscode' && repo?.rootPath) {
		return `vscode://file/${repo.rootPath}/${clean}:${line}`;
	}
	const base = repo?.remoteUrl || fallbackRemote(repo?.id);
	const branch = repo?.branch || 'main';
	return `${base}/blob/${branch}/${clean}#L${line}`;
}

function fallbackRemote(id?: RepoId): string {
	switch (id) {
		case 'CSwL':
			return 'https://github.com/cslib-community/CSwL';
		case 'Foundation':
			return 'https://github.com/FormalizedFormalLogic/Foundation';
		case 'alc':
			return 'https://github.com/cslib-community/alc';
		case 'cslib':
			return 'https://github.com/leanprover/cslib';
		case 'cslib-frontier':
			return 'https://github.com/cslib-community/cslib-frontier';
		case 'manyvalued':
			return 'https://github.com/cslib-community/manyvalued';
		default:
			return 'https://github.com';
	}
}

export function flattenDirFiles(nodes: DirNode[]): FileEntry[] {
	const out: FileEntry[] = [];
	const seen = new Set<string>();

	function walk(list: DirNode[]) {
		for (const node of list) {
			for (const file of node.files) {
				if (!seen.has(file.relPath)) {
					seen.add(file.relPath);
					out.push(file);
				}
			}
			walk(node.dirs);
		}
	}

	walk(nodes);
	return out;
}

export function findFilesInDirs(repo: RepoTree | undefined, dirs: string[]): FileEntry[] {
	if (!repo || dirs.length === 0) return [];
	const all = flattenDirFiles(repo.logicRoots);
	return all.filter((f) =>
		dirs.some((d) => f.relPath === d || f.relPath === `${d}.lean` || f.relPath.startsWith(`${d}/`))
	);
}

export function checkGrammarSync(
	treeData: ScannedProjectsPayload,
	repoId: RepoId,
	grammar: GrammarLink
): { ok: boolean; reason?: string } {
	const repo = treeData.repos[repoId];
	if (!repo) return { ok: false, reason: 'Repo missing from scan JSON' };
	const files = flattenDirFiles(repo.logicRoots);
	const match = files.find((f) => f.relPath === grammar.file);
	if (!match) return { ok: false, reason: 'File not indexed in tree scan' };
	if (grammar.kind === 'doc') return { ok: true };
	const decl = match.decls.find(
		(d) =>
			(d.name === grammar.symbol || d.name.endsWith(`.${grammar.symbol}`)) &&
			d.line === grammar.line
	);
	if (!decl) {
		const moved = match.decls.find(
			(d) => d.name === grammar.symbol || d.name.endsWith(`.${grammar.symbol}`)
		);
		if (moved) {
			return { ok: false, reason: `Symbol moved to L${moved.line}` };
		}
	}
	return { ok: true };
}
