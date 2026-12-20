/**
 * Non-empty string. Enforced at runtime by scripts/validate-logic-catalog.ts.
 * Use `string` only where an empty string is valid (e.g. optional notes).
 */
export type NonEmptyString = string;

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

export type DeclKind =
	| 'inductive'
	| 'structure'
	| 'class'
	| 'abbrev'
	| 'def'
	| 'theorem'
	| 'lemma'
	| 'instance'
	| 'opaque'
	| 'axiom';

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

export type ZooEdgeType =
	| 'eq'
	| 'sub'
	| 'ssub'
	| 'translation'
	| 'glivenko-translation'
	| 'conservative-extension'
	| 'axiomatic-extension'
	| 'interpretation'
	| 'formulated-in'
	| 'specialization'
	| 'fragment-of'
	| 'proof-calculus-for'
	| 'p-simulates'
	| 'separates'
	| 'provability-logic-of'
	| 'assertion-language'
	| 'algebraic-classification'
	| 'uses-predicates-over'
	| 'captures';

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

export interface LogicZooNode {
	id: NonEmptyString;
	label: NonEmptyString;
	subtitle: NonEmptyString;
	family: LogicCategory;
	cluster: ZooCluster;
	repos: RepoId[];
	sourceNote: NonEmptyString;
	/** Node kind from the catalog (logic, theory, framework, tool, etc.) */
	kind: NodeKind;
}

export interface LogicZooEdge {
	id: NonEmptyString;
	from: NonEmptyString;
	to: NonEmptyString;
	type: ZooEdgeType;
	source: ZooEdgeSource;
	label: NonEmptyString;
	note: NonEmptyString;
	/** Verification status of the relation */
	status: RelationStatus;
	/** Evidence references (file:line) for this relation */
	evidence: EvidenceRef[];
	/** Literature reference (Wikipedia, paper) for 'literature-only' status edges */
	reference: string;
}

export interface LogicZooPayload {
	schemaVersion: number;
	generatedAt: string;
	nodes: LogicZooNode[];
	edges: LogicZooEdge[];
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
	| 'glivenko-translation'
	| 'conservative-extension'
	| 'axiomatic-extension'
	| 'interpretation'
	| 'formulated-in'
	| 'specialization'
	| 'fragment-of'
	| 'proof-calculus-for'
	| 'p-simulates'
	| 'separates'
	| 'provability-logic-of'
	| 'assertion-language'
	| 'algebraic-classification'
	| 'uses-predicates-over'
	| 'captures';

export type RelationStatus = 'lean-verified' | 'literature-only' | 'unverified' | 'unsupported';

export type StrengthRelationKind = 'weaker-than' | 'strictly-weaker-than';

export function isStrengthRelation(
	rel: CatalogRelation
): rel is Extract<CatalogRelation, { kind: StrengthRelationKind }> {
	return rel.kind === 'weaker-than' || rel.kind === 'strictly-weaker-than';
}

export interface EvidenceRef {
	repo: RepoId;
	file: NonEmptyString;
	line: number;
}

export interface Implementation {
	repo: RepoId;
	file: NonEmptyString;
	line: number;
	status: ImplementationStatus;
	note?: string;
}

export interface CatalogNode {
	id: NonEmptyString;
	label: NonEmptyString;
	subtitle: NonEmptyString;
	kind: NodeKind;
	language: LanguageClass;
	family: LogicCategory;
	cluster: ZooCluster;
	implementations: Implementation[];
	/** Theory is essentially undecidable (interprets Q / has undecidable theoremhood). Verified. */
	essentiallyUndecidable?: boolean;
	/**
	 * Gödel's first incompleteness theorem applies (theory is r.e., consistent, interprets Q).
	 * `true`/`false` = Lean-verified; 'literature-only'/'unverified' = no Lean instance decision.
	 * A failed instance search is NOT evidence of `false`.
	 */
	g1Applicable?: boolean | 'literature-only' | 'unverified';
	/**
	 * Gödel's second incompleteness theorem applies (theory can formalize its own
	 * provability and Con(T) is unprovable in T, given consistency).
	 * `true`/`false` = Lean-verified; 'literature-only'/'unverified' = no Lean instance decision.
	 * A failed instance search is NOT evidence of `false`.
	 */
	g2Applicable?: boolean | 'literature-only' | 'unverified';
	notes?: string;
}

interface CatalogRelationBase {
	id: NonEmptyString;
	evidence: EvidenceRef[];
	status: RelationStatus;
	note: NonEmptyString;
	/** Literature reference (Wikipedia, paper) for 'literature-only' status relations. Empty for 'lean-verified' (evidence is the reference). */
	reference: string;
}

export type CatalogRelation =
	| (CatalogRelationBase & {
			kind: StrengthRelationKind;
			weaker: NonEmptyString;
			stronger: NonEmptyString;
	  })
	| (CatalogRelationBase & {
			kind: Exclude<RelationKind, StrengthRelationKind>;
			from: NonEmptyString;
			to: NonEmptyString;
	  });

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
