/**
 * Arktype schemas for runtime validation of data payloads.
 * These ensure generated data matches expected types at runtime.
 *
 * All schemas are defined in a single scope to allow cross-references.
 */
import { type } from 'arktype';

// ─────────────────────────────────────────────────────────────────────────────
// Schema scope with all types
// ─────────────────────────────────────────────────────────────────────────────

const schemas = type.scope({
	// ─────────────────────────────────────────────────────────────────────────
	// Base enums
	// ─────────────────────────────────────────────────────────────────────────
	RepoId:
		"'CSwL' | 'Foundation' | 'Foundation-pre-855' | 'alc' | 'cslib' | 'cslib-frontier' | 'manyvalued' | 'unity-of-logic'",
	DeclKind: "'inductive' | 'structure' | 'class' | 'abbrev' | 'def' | 'theorem' | 'lemma'",
	LogicCategory:
		"'propositional' | 'linear' | 'first-second-order' | 'modal-provability' | 'temporal-process' | 'many-valued' | 'program-arithmetic'",
	ImplStatus: "'complete' | 'partial' | 'todo' | 'removed' | 'pedagogical'",
	ZooEdgeType: "'eq' | 'sub' | 'ssub' | 'translation'",
	ZooCluster:
		"'arithmetic' | 'propositional-linear' | 'fol-sol-hol' | 'modal-provability' | 'temporal-manyvalued'",
	ZooEdgeSource:
		"'arithmetic.json' | 'foundation-provability' | 'unity-of-logic' | 'cslib-hierarchy' | 'cross-library'",
	LinkMode: "'github' | 'antigravity'",

	// ─────────────────────────────────────────────────────────────────────────
	// Scanned projects payload
	// ─────────────────────────────────────────────────────────────────────────
	DeclHit: {
		line: 'number',
		kind: 'DeclKind',
		name: 'string'
	},
	FileEntry: {
		name: 'string',
		relPath: 'string',
		lineCount: 'number',
		decls: 'DeclHit[]'
	},
	DirNode: {
		name: 'string',
		relPath: 'string',
		fileCount: 'number',
		files: 'FileEntry[]',
		dirs: 'DirNode[]'
	},
	RepoTree: {
		id: 'RepoId',
		rootPath: 'string',
		codeRoot: 'string',
		remoteUrl: 'string',
		branch: 'string',
		commit: 'string',
		totalLeanFiles: 'number',
		logicFileCount: 'number',
		logicRoots: 'DirNode[]'
	},
	ScannedProjectsPayload: {
		generatedAt: 'string',
		sourceRoot: 'string',
		repos: 'Record<RepoId, RepoTree>'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Logic info payload
	// ─────────────────────────────────────────────────────────────────────────
	CategoryMeta: {
		id: 'LogicCategory',
		label: 'string',
		description: 'string'
	},
	GrammarLink: {
		label: 'string',
		symbol: 'string',
		kind: 'DeclKind | "doc"',
		file: 'string',
		line: 'number',
		gist: 'string',
		'status?': 'ImplStatus'
	},
	RepoLogicCell: {
		present: 'boolean',
		dirs: 'string[]',
		'status?': 'ImplStatus',
		'note?': 'string',
		grammars: 'GrammarLink[]'
	},
	LogicFamilyInfo: {
		id: 'string',
		shortName: 'string',
		fullName: 'string',
		family: 'LogicCategory',
		description: 'string',
		differences: 'string',
		repos: 'Record<RepoId, RepoLogicCell>'
	},
	LogicInfoPayload: {
		schemaVersion: 'number',
		updatedAt: 'string',
		categories: 'CategoryMeta[]',
		logics: 'LogicFamilyInfo[]'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Logic zoo payload
	// ─────────────────────────────────────────────────────────────────────────
	EvidenceRef: {
		repo: 'RepoId',
		file: 'string',
		declaration: 'string',
		line: 'number'
	},
	LogicZooRawEdge: {
		type: "'eq' | 'sub' | 'ssub'",
		from: 'string',
		to: 'string'
	},
	LogicZooNode: {
		id: 'string',
		'rawKey?': 'string',
		label: 'string',
		'subtitle?': 'string',
		family: 'LogicCategory',
		cluster: 'ZooCluster',
		repos: 'RepoId[]',
		'logicInfoId?': 'string',
		'sourceNote?': 'string',
		'goedelIncompleteness?': 'boolean'
	},
	LogicZooEdge: {
		id: 'string',
		from: 'string',
		to: 'string',
		type: 'ZooEdgeType',
		source: 'ZooEdgeSource',
		'label?': 'string',
		'note?': 'string',
		'status?': "'verified' | 'unverified' | 'rejected'",
		'evidence?': 'EvidenceRef[]'
	},
	LogicZooPayload: {
		schemaVersion: 'number',
		generatedAt: 'string',
		arithmeticZooSource: 'string',
		omittedArithmeticKeys: 'string[]',
		arithmeticRawEdges: 'LogicZooRawEdge[]',
		nodes: 'LogicZooNode[]',
		edges: 'LogicZooEdge[]',
		'auditEdges?': 'LogicZooEdge[]'
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Catalog schema
	// ─────────────────────────────────────────────────────────────────────────
	NodeKind:
		"'logic' | 'theory' | 'calculus' | 'proof-system' | 'semantics' | 'framework' | 'pedagogical' | 'tool'",
	LanguageClass:
		"'propositional' | 'first-order' | 'second-order' | 'higher-order' | 'modal' | 'temporal' | 'linear' | 'many-valued' | 'arithmetic' | 'set-theory' | 'type-theory' | 'program' | 'description' | 'process' | 'other'",
	ImplementationStatus: "'verified' | 'partial' | 'unverified' | 'pedagogical'",
	RelationKind:
		"'equivalent' | 'weaker-than' | 'strictly-weaker-than' | 'translation' | 'conservative-extension' | 'interpretation' | 'formulated-in' | 'specialization' | 'fragment-of' | 'proof-calculus-for' | 'p-simulates' | 'separates' | 'provability-logic-of' | 'assertion-language'",
	RelationStatus: "'verified' | 'unverified' | 'rejected'",
	Implementation: {
		repo: 'RepoId',
		file: 'string',
		declaration: 'string',
		line: 'number',
		status: 'ImplementationStatus',
		'reuse?': 'string',
		'note?': 'string'
	},
	CatalogNode: {
		id: 'string',
		label: 'string',
		'subtitle?': 'string',
		kind: 'NodeKind',
		language: 'LanguageClass',
		family: 'LogicCategory',
		cluster: 'ZooCluster',
		implementations: 'Implementation[]',
		'goedelIncompleteness?': 'boolean',
		'notes?': 'string'
	},
	CatalogRelation: {
		id: 'string',
		kind: 'RelationKind',
		'weaker?': 'string',
		'stronger?': 'string',
		'from?': 'string',
		'to?': 'string',
		evidence: 'EvidenceRef[]',
		status: 'RelationStatus',
		'hypotheses?': 'string',
		'note?': 'string'
	},
	LogicCatalog: {
		schemaVersion: 'number',
		nodes: 'CatalogNode[]',
		relations: 'CatalogRelation[]'
	}
});

// Export the module with all schemas
export const schemaModule = schemas.export();

// Also export individual schemas for convenience
export const {
	RepoId,
	DeclKind,
	LogicCategory,
	ImplStatus,
	ZooEdgeType,
	ZooCluster,
	ZooEdgeSource,
	LinkMode,
	DeclHit,
	FileEntry,
	DirNode: DirNodeSchema,
	RepoTree,
	ScannedProjectsPayload,
	CategoryMeta,
	GrammarLink,
	RepoLogicCell,
	LogicFamilyInfo,
	LogicInfoPayload,
	EvidenceRef,
	LogicZooRawEdge,
	LogicZooNode,
	LogicZooEdge,
	LogicZooPayload,
	NodeKind,
	LanguageClass,
	ImplementationStatus,
	RelationKind,
	RelationStatus,
	Implementation,
	CatalogNode,
	CatalogRelation,
	LogicCatalog
} = schemaModule;
