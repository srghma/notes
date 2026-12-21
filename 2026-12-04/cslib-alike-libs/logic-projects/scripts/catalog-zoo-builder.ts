/**
 * Catalog-driven zoo graph builder.
 *
 * Replaces the hard-coded ARITHMETIC_META / MANUAL_EDGES in logic-zoo-builder.ts.
 * Reads from scripts/logic-catalog.ts and generates the LogicZooPayload
 * consumed by the UI.
 *
 * Strategy:
 *   - Nodes: from catalog nodes (repos derived from implementations)
 *   - Active edges: verified + known relations
 *   - All edges: verified, known, and unverified relations
 */
import {
	isStrengthRelation,
	type CatalogRelation,
	type LogicCatalog,
	type LogicZooEdge,
	type LogicZooNode,
	type LogicZooPayload,
	type RepoId,
	type ZooEdgeType
} from '../src/lib/data/types';
import { filterMap } from '../src/lib/utils/transforms';
import catalog from '../src/lib/data/logic-catalog';

// Map new relation kinds to old ZooEdgeType for UI compatibility
function mapRelationKindToEdgeType(kind: CatalogRelation['kind']): ZooEdgeType {
	switch (kind) {
		case 'equivalent':
			return 'eq';
		case 'weaker-than':
			return 'sub';
		case 'translation':
			return 'translation';
		case 'glivenko-translation':
			return 'glivenko-translation';
		case 'conservative-extension':
			return 'conservative-extension';
		case 'axiomatic-extension':
			return 'axiomatic-extension';
		case 'interpretation':
			return 'interpretation';
		case 'formulated-in':
			return 'formulated-in';
		case 'specialization':
			return 'specialization';
		case 'fragment-of':
			return 'fragment-of';
		case 'proof-calculus-for':
			return 'proof-calculus-for';
		case 'p-simulates':
			return 'p-simulates';
		case 'separates':
			return 'separates';
		case 'provability-logic-of':
			return 'provability-logic-of';
		case 'assertion-language':
			return 'assertion-language';
		case 'algebraic-classification':
			return 'algebraic-classification';
		case 'uses-predicates-over':
			return 'uses-predicates-over';
		case 'captures':
			return 'captures';
		default: {
			const _exhaustive: never = kind;
			throw new Error(`Unhandled relation kind: ${String(_exhaustive)}`);
		}
	}
}

// Determine the zoo cluster from the node's family
export function nodeCluster(family: string): LogicZooNode['cluster'] {
	switch (family) {
		case 'program-arithmetic':
			return 'arithmetic';
		case 'propositional':
		case 'linear':
			return 'propositional-linear';
		case 'first-second-order':
			return 'fol-sol-hol';
		case 'modal-provability':
			return 'modal-provability';
		case 'temporal-process':
		case 'many-valued':
			return 'temporal-manyvalued';
		default:
			return 'propositional-linear';
	}
}

// Derive repos from node implementations
function reposFromImpls(impls: { repo: RepoId }[]): RepoId[] {
	return [...new Set(impls.map((i) => i.repo))];
}

export function buildZooPayloadFromCatalog(cat: LogicCatalog): LogicZooPayload {
	// Build nodes — every catalog node appears (implementations or framework status not required)
	const nodes: LogicZooNode[] = cat.nodes.map((n) => ({
		id: n.id,
		label: n.label,
		subtitle: n.subtitle,
		family: n.family,
		cluster: nodeCluster(n.family),
		repos: reposFromImpls(n.implementations),
		sourceNote: n.notes ?? '',
		kind: n.kind,
		...(n.noLeanImplementation !== undefined
			? { noLeanImplementation: n.noLeanImplementation }
			: {})
	}));

	const nodeIds = new Set(nodes.map((n) => n.id));

	// Build edges — only include relations with valid endpoints that exist in the node set
	const edges: LogicZooEdge[] = filterMap(
		cat.relations,
		(rel) => {
			if (isStrengthRelation(rel)) {
				return nodeIds.has(rel.weaker) && nodeIds.has(rel.stronger);
			}
			return nodeIds.has(rel.from) && nodeIds.has(rel.to);
		},
		(rel): LogicZooEdge => {
			const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
			const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
			return {
				id: rel.id,
				from,
				to,
				type: isStrengthRelation(rel)
					? rel.strict
						? 'ssub'
						: 'sub'
					: mapRelationKindToEdgeType(rel.kind),
				source: 'cross-library',
				label: isStrengthRelation(rel)
					? rel.strict
						? 'weaker-than (strict)'
						: 'weaker-than'
					: rel.kind,
				note: rel.note,
				status: rel.status,
				evidence: rel.evidence,
				reference: rel.reference,
				// Carry strictness provenance to the UI; omitted entirely when absent.
				...(isStrengthRelation(rel) && rel.strictStatus ? { strictStatus: rel.strictStatus } : {}),
				...(isStrengthRelation(rel) && rel.strictCitation
					? { strictCitation: rel.strictCitation }
					: {})
			};
		}
	);

	// ── Build-time consistency checks (fail fast) ──

	// 1. Every catalog node with implementations must appear as a zoo node
	for (const catNode of cat.nodes) {
		if (catNode.implementations.length > 0 && !nodeIds.has(catNode.id)) {
			throw new Error(
				`[builder] Catalog node "${catNode.id}" has ${catNode.implementations.length} implementation(s) but was not included as a zoo node`
			);
		}
	}

	// 2. Every zoo node must come from a catalog node
	const catNodeIds = new Set(cat.nodes.map((n) => n.id));
	for (const zooNode of nodes) {
		if (!catNodeIds.has(zooNode.id)) {
			throw new Error(`[builder] Zoo node "${zooNode.id}" has no corresponding catalog node`);
		}
	}

	// 3. Every catalog relation with both endpoints as zoo nodes must appear as a zoo edge
	const edgeIds = new Set(edges.map((e) => e.id));
	for (const rel of cat.relations) {
		const from = isStrengthRelation(rel) ? rel.weaker : rel.from;
		const to = isStrengthRelation(rel) ? rel.stronger : rel.to;
		if (nodeIds.has(from) && nodeIds.has(to) && !edgeIds.has(rel.id)) {
			throw new Error(
				`[builder] Catalog relation "${rel.id}" (${from} → ${to}) has valid endpoints but was not included as a zoo edge`
			);
		}
	}

	// 4. Every zoo edge must come from a catalog relation
	const catRelIds = new Set(cat.relations.map((r) => r.id));
	for (const edge of edges) {
		if (!catRelIds.has(edge.id)) {
			throw new Error(`[builder] Zoo edge "${edge.id}" has no corresponding catalog relation`);
		}
	}

	return {
		schemaVersion: 2,
		generatedAt: new Date().toISOString(),
		nodes,
		edges
	};
}

// CLI entry point: generate the zoo graph from the catalog
if (import.meta.main) {
	const { writeFileSync } = await import('node:fs');
	const { resolve } = await import('node:path');
	const ZOO_TS_PATH = resolve(import.meta.dirname, '../src/lib/data/logic-zoo-graph.ts');

	const payload = buildZooPayloadFromCatalog(catalog);
	writeFileSync(
		ZOO_TS_PATH,
		`// This file is auto-generated by scripts/catalog-zoo-builder.ts. Do not edit manually.\nimport type { LogicZooPayload } from './types';\n\nexport default ${JSON.stringify(payload, null, '\t')} satisfies LogicZooPayload;\n`,
		'utf8'
	);
	console.log(
		`[zoo] wrote ${ZOO_TS_PATH} (nodes=${payload.nodes.length}, activeEdges=${payload.edges.length})`
	);
}
