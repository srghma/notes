export const REPO_IDS = [
	'CSwL',
	'Foundation',
	'Foundation-pre-855',
	'alc',
	'cslib',
	'cslib-frontier',
	'manyvalued',
	'unity-of-logic'
] as const;

export type RepoId = (typeof REPO_IDS)[number];

export type DeclKind = 'inductive' | 'structure' | 'class' | 'abbrev' | 'def';

export interface DeclHit {
	line: number;
	kind: DeclKind;
	name: string;
}

export interface FileEntry {
	name: string;
	relPath: string;
	lineCount: number;
	decls: DeclHit[];
}

export interface DirNode {
	name: string;
	relPath: string;
	fileCount: number;
	files: FileEntry[];
	dirs: DirNode[];
}

export interface RepoTree {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	remoteUrl: string;
	branch: string;
	commit: string;
	totalLeanFiles: number;
	logicFileCount: number;
	logicRoots: DirNode[];
}

export interface HolSearchMatch {
	repoId: RepoId;
	file: string;
	line: number;
	terms: string[];
	snippet: string;
}

export interface HolSearchResult {
	query: string;
	searchedAt: string;
	searchedFileCount: number;
	matches: HolSearchMatch[];
}

export interface ScannedProjectsPayload {
	generatedAt: string;
	sourceRoot: string;
	holSearch: HolSearchResult;
	repos: Record<RepoId, RepoTree>;
}

export type LogicCategory =
	| 'propositional'
	| 'linear'
	| 'first-second-order'
	| 'modal-provability'
	| 'temporal-process'
	| 'many-valued'
	| 'program-arithmetic';

export interface CategoryMeta {
	id: LogicCategory;
	label: string;
	description: string;
}

export type ImplStatus = 'complete' | 'partial' | 'todo' | 'removed' | 'pedagogical';

export interface GrammarLink {
	label: string;
	symbol: string;
	kind: DeclKind | 'doc';
	file: string;
	line: number;
	gist: string;
	status?: ImplStatus;
}

export interface RepoLogicCell {
	present: boolean;
	dirs: string[];
	status?: ImplStatus;
	note?: string;
	grammars: GrammarLink[];
}

export interface LogicFamilyInfo {
	id: string;
	shortName: string;
	fullName: string;
	family: LogicCategory;
	description: string;
	differences: string;
	repos: Record<RepoId, RepoLogicCell>;
}

export interface LogicInfoPayload {
	schemaVersion: number;
	updatedAt: string;
	categories: CategoryMeta[];
	logics: LogicFamilyInfo[];
}

export type LinkMode = 'github' | 'antigravity';
