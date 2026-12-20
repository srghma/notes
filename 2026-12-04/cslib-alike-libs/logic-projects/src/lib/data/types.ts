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

export type DeclKind = 'inductive' | 'structure' | 'class' | 'abbrev' | 'def' | 'theorem' | 'lemma';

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
	/** Verification status of the relation */
	status?: 'verified' | 'unverified' | 'rejected';
	/** Evidence references (file:line) for this relation */
	evidence?: EvidenceRef[];
}

export interface LogicZooPayload {
	schemaVersion: number;
	generatedAt: string;
	arithmeticZooSource: string;
	omittedArithmeticKeys: string[];
	arithmeticRawEdges: LogicZooRawEdge[];
	nodes: LogicZooNode[];
	edges: LogicZooEdge[];
	/** Unverified and rejected relations, for the audit view. Not shown by default. */
	auditEdges?: LogicZooEdge[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Catalog schema (milestone 1): curated nodes, implementations, relations
// ─────────────────────────────────────────────────────────────────────────────

export type NodeKind =
	| 'logic'
	| 'theory'
	| 'calculus'
	| 'proof-system'
	| 'semantics'
	| 'framework'
	| 'pedagogical'
	| 'tool';

export type LanguageClass =
	| 'propositional'
	| 'first-order'
	| 'second-order'
	| 'higher-order'
	| 'modal'
	| 'temporal'
	| 'linear'
	| 'many-valued'
	| 'arithmetic'
	| 'set-theory'
	| 'type-theory'
	| 'program'
	| 'description'
	| 'process'
	| 'other';

export type ImplementationStatus = 'verified' | 'partial' | 'unverified' | 'pedagogical';

export type RelationKind =
	| 'equivalent'
	| 'weaker-than'
	| 'strictly-weaker-than'
	| 'translation'
	| 'conservative-extension'
	| 'interpretation'
	| 'formulated-in'
	| 'specialization'
	| 'fragment-of'
	| 'proof-calculus-for'
	| 'p-simulates'
	| 'separates'
	| 'provability-logic-of'
	| 'assertion-language';

export type RelationStatus = 'verified' | 'unverified' | 'rejected';

export type StrengthRelationKind = 'weaker-than' | 'strictly-weaker-than';

export function isStrengthRelation(kind: RelationKind): kind is StrengthRelationKind {
	return kind === 'weaker-than' || kind === 'strictly-weaker-than';
}

export interface EvidenceRef {
	repo: RepoId;
	file: string;
	declaration: string;
	line: number;
}

export interface Implementation {
	repo: RepoId;
	file: string;
	declaration: string;
	line: number;
	status: ImplementationStatus;
	reuse?: string;
	note?: string;
}

export interface CatalogNode {
	id: string;
	label: string;
	subtitle?: string;
	kind: NodeKind;
	language: LanguageClass;
	family: LogicCategory;
	cluster: ZooCluster;
	implementations: Implementation[];
	goedelIncompleteness?: boolean;
	notes?: string;
}

export interface CatalogRelation {
	id: string;
	kind: RelationKind;
	// Strength relations use weaker/stronger; other relations use from/to.
	weaker?: string;
	stronger?: string;
	from?: string;
	to?: string;
	evidence: EvidenceRef[];
	status: RelationStatus;
	hypotheses?: string;
	note?: string;
}

export interface LogicCatalog {
	schemaVersion: number;
	nodes: CatalogNode[];
	relations: CatalogRelation[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Validation report types
// ─────────────────────────────────────────────────────────────────────────────

export type ValidationSeverity = 'error' | 'warning' | 'info';

export type ValidationCategory =
	| 'repository'
	| 'missing-evidence'
	| 'direction'
	| 'compatibility'
	| 'strictness'
	| 'duplicate'
	| 'self-loop'
	| 'cycle';

export interface ValidationIssue {
	severity: ValidationSeverity;
	category: ValidationCategory;
	message: string;
	nodeId?: string;
	relationId?: string;
}

export interface ValidationReport {
	issues: ValidationIssue[];
	errorCount: number;
	warningCount: number;
	infoCount: number;
}
