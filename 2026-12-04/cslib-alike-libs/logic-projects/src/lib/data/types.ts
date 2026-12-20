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

export interface ScannedProjectsPayload {
	generatedAt: string;
	sourceRoot: string;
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

export type ZooEdgeType = 'eq' | 'sub' | 'ssub' | 'translation';

export type ZooCluster =
	| 'arithmetic'
	| 'propositional-linear'
	| 'fol-sol-hol'
	| 'modal-provability'
	| 'temporal-manyvalued';

export type ZooEdgeSource =
	| 'arithmetic.json'
	| 'foundation-provability'
	| 'unity-of-logic'
	| 'cslib-hierarchy'
	| 'cross-library';

export interface LogicZooRawEdge {
	type: 'eq' | 'sub' | 'ssub';
	from: string;
	to: string;
}

export interface LogicZooNode {
	id: string;
	rawKey?: string;
	label: string;
	subtitle?: string;
	family: LogicCategory;
	cluster: ZooCluster;
	repos: RepoId[];
	logicInfoId?: string;
	sourceNote?: string;
	goedelIncompleteness?: boolean;
}

export interface LogicZooEdge {
	id: string;
	from: string;
	to: string;
	type: ZooEdgeType;
	source: ZooEdgeSource;
	label?: string;
	note?: string;
}

export interface LogicZooPayload {
	schemaVersion: number;
	generatedAt: string;
	arithmeticZooSource: string;
	omittedArithmeticKeys: string[];
	arithmeticRawEdges: LogicZooRawEdge[];
	nodes: LogicZooNode[];
	edges: LogicZooEdge[];
}
