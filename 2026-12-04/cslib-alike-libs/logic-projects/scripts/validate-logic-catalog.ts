/**
 * Read-only validator for the logic catalog.
 *
 * Checks:
 *   1. Repository problems: implementation files exist, declarations at recorded lines,
 *      `present` flags backed by actual implementations.
 *   2. Missing-evidence: relations without evidence references, unsupported strictness.
 *   3. Direction problems: strength direction ambiguity (weaker/stronger vs from/to).
 *   4. Compatibility problems: wrong-kind edges (theory→logic with strength, etc.).
 *   5. Structural problems: duplicate ids, self-loops, cycles in strength DAG.
 *
 * Does NOT modify any files. Exits with code 1 if any errors are found.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
	isStrengthRelation,
	type CatalogNode,
	type CatalogRelation,
	type DeclKind,
	type EvidenceRef,
	type Implementation,
	type LogicCatalog,
	type ScannedProjectsPayload,
	type ValidationCategory
} from '../src/lib/data/types';
import rawTreeData from '../src/lib/data/projects-with-logics-dirs-and-files';
import rawInfoData from '../src/lib/data/projects-with-logics-dirs-and-files-info';
import {
	catalogEvidenceReferenceProblems,
	catalogImplementationDeclarationProblems,
	catalogImplementationProblems,
	getCatalogFileEntry,
	infoCatalogRepoProblems
} from '../src/lib/utils/catalog-consistency';
import { LEAN_DECL_RE, LEAN_ANON_INSTANCE_RE } from '../src/lib/utils/regexps';
import { UnionFind, findCycles } from '../src/lib/utils/graph';
import { nodeCluster } from './catalog-zoo-builder';
import {
	createIssueCollector,
	checkDuplicateIds,
	checkLineRange,
	generateReport
} from '../src/lib/utils/validation';

const getFileEntry = getCatalogFileEntry;

// Node kinds that are compatible with strength relations
const STRENGTH_COMPATIBLE_KINDS = new Set(['logic', 'theory', 'calculus']);
// Language classes that should not be mixed in strength relations
const STRENGTH_LANGUAGE_GROUPS: Record<string, string> = {
	propositional: 'propositional',
	'first-order': 'first-order',
	'second-order': 'second-order',
	'higher-order': 'higher-order',
	modal: 'modal',
	temporal: 'temporal',
	linear: 'linear',
	'many-valued': 'many-valued',
	arithmetic: 'arithmetic',
	'set-theory': 'set-theory',
	'type-theory': 'type-theory',
	program: 'program',
	description: 'description',
	process: 'process',
	other: 'other'
};

function checkImplementation(
	impl: Implementation,
	nodeId: string,
	collector: ReturnType<typeof createIssueCollector>
): void {
	const entry = getFileEntry(impl.repo, impl.file);
	const filePath = `${impl.repo}/${impl.file}`;

	if (!checkLineRange(filePath, impl.line, entry, collector, 'repository', { nodeId })) {
		return;
	}
}

// Declaration kinds that only introduce an entity (no relation between nodes)
const DEFINITION_KINDS = new Set<DeclKind>([
	'inductive',
	'structure',
	'class',
	'abbrev',
	'def',
	'opaque',
	'axiom'
]);
// Declaration kinds that can state a relation between two nodes
const THEOREM_KINDS = new Set<DeclKind>(['theorem', 'lemma']);
// `instance` is neutral: instances are frequently definitional (inferInstance),
// so neither definitionOnly nor theorem-level evidence is assumed from the kind alone.
function checkEvidence(
	ev: EvidenceRef,
	relationId: string,
	collector: ReturnType<typeof createIssueCollector>
): void {
	const entry = getFileEntry(ev.repo, ev.file);
	const filePath = `${ev.repo}/${ev.file}`;

	// File and line-range diagnostics are centralized in
	// catalogEvidenceReferenceProblems, which runs before relation checks.
	if (!entry.exists || ev.line < 1 || ev.line > entry.lines.length) return;

	const line = entry.lines[ev.line - 1] ?? '';
	if (line.trim() === '') {
		collector.warning(
			'evidence-strength',
			`Evidence ${filePath}:${ev.line} for relation ${relationId} points at an empty line`,
			{ relationId }
		);
		return;
	}

	// Declaration-kind consistency: theorem-level evidence should cite a
	// theorem/lemma/instance line; definitionOnly evidence should cite a declaration.
	const trimmed = line.trim();
	const match = LEAN_DECL_RE.exec(trimmed);
	const isAnonInstance = !match && LEAN_ANON_INSTANCE_RE.test(trimmed);
	// Non-declaration evidence is reported as a warning by
	// catalogEvidenceReferenceProblems; proof steps remain allowed with review.
	if (!match && !isAnonInstance) return;
	const kind: DeclKind = match ? (match[1] as DeclKind) : 'instance';
	if (ev.definitionOnly && THEOREM_KINDS.has(kind)) {
		collector.warning(
			'evidence-strength',
			`Evidence ${filePath}:${ev.line} for relation ${relationId} is a '${kind}' but flagged definitionOnly`,
			{ relationId }
		);
	} else if (!ev.definitionOnly && DEFINITION_KINDS.has(kind)) {
		collector.warning(
			'evidence-strength',
			`Evidence ${filePath}:${ev.line} for relation ${relationId} cites only a '${kind}' declaration — set definitionOnly: true and consider status 'partial'`,
			{ relationId }
		);
	}
}

function checkRelation(
	rel: CatalogRelation,
	nodeMap: Map<string, CatalogNode>,
	collector: ReturnType<typeof createIssueCollector>
): void {
	// Resolve endpoints
	let endpointA: string;
	let endpointB: string;

	if (isStrengthRelation(rel)) {
		endpointA = rel.weaker;
		endpointB = rel.stronger;
	} else {
		endpointA = rel.from;
		endpointB = rel.to;
	}

	const nodeA = nodeMap.get(endpointA);
	const nodeB = nodeMap.get(endpointB);

	if (!nodeA) {
		collector.error('compatibility', `Relation ${rel.id}: unknown endpoint node "${endpointA}"`, {
			relationId: rel.id
		});
	}
	if (!nodeB) {
		collector.error('compatibility', `Relation ${rel.id}: unknown endpoint node "${endpointB}"`, {
			relationId: rel.id
		});
	}
	if (endpointA === endpointB) {
		collector.error('self-loop', `Relation ${rel.id} is a self-loop on node "${endpointA}"`, {
			relationId: rel.id
		});
	}

	// Kind compatibility for strength relations
	if (isStrengthRelation(rel) && nodeA && nodeB) {
		if (!STRENGTH_COMPATIBLE_KINDS.has(nodeA.kind) || !STRENGTH_COMPATIBLE_KINDS.has(nodeB.kind)) {
			collector.error(
				'compatibility',
				`Strength relation ${rel.id} (${rel.kind}) connects incompatible node kinds: ${nodeA.id} (${nodeA.kind}) → ${nodeB.id} (${nodeB.kind})`,
				{ relationId: rel.id, nodeId: nodeA.id }
			);
		}

		// Check language class mixing
		const langA = STRENGTH_LANGUAGE_GROUPS[nodeA.language];
		const langB = STRENGTH_LANGUAGE_GROUPS[nodeB.language];
		if (langA && langB && langA !== langB && langA !== 'other' && langB !== 'other') {
			const kindA = nodeA.kind;
			const kindB = nodeB.kind;
			if ((kindA === 'theory' && kindB === 'logic') || (kindA === 'logic' && kindB === 'theory')) {
				collector.warning(
					'compatibility',
					`Strength relation ${rel.id} mixes theory (${nodeA.id}) with logic (${nodeB.id}) across language classes ${nodeA.language} ↔ ${nodeB.language}. Verify this is intentional.`,
					{ relationId: rel.id }
				);
			}
		}
	}

	// Evidence check
	if (rel.status === 'lean-verified' && rel.evidence.length === 0) {
		collector.error(
			'missing-evidence',
			`Relation ${rel.id} (${rel.kind}) is marked "lean-verified" but has no evidence references`,
			{ relationId: rel.id }
		);
	}
	if (rel.status === 'literature-only' && rel.reference === '') {
		collector.error(
			'missing-evidence',
			`Relation ${rel.id} (${rel.kind}) is marked "literature-only" but has no literature reference`,
			{ relationId: rel.id }
		);
	}
	// Definition-only evidence: a declaration line shows an entity exists, not that a relation holds.
	if (
		rel.status === 'lean-verified' &&
		rel.evidence.length > 0 &&
		rel.evidence.every((ev) => ev.definitionOnly)
	) {
		collector.warning(
			'evidence-strength',
			`Relation ${rel.id} (${rel.kind}) is lean-verified but cites only declaration lines, not a theorem relating the two nodes`,
			{ relationId: rel.id }
		);
	}
	// Structured citation: literature-only relations need a complete citation (author/work/year).
	if (rel.status === 'literature-only') {
		const c = rel.citation;
		if (!c) {
			collector.error(
				'citation-structure',
				`Relation ${rel.id} (${rel.kind}) is literature-only but lacks a structured citation (author/work/year): ${rel.reference}`,
				{ relationId: rel.id }
			);
		} else if (!c.author.trim() || !c.work.trim() || !Number.isInteger(c.year) || c.year <= 0) {
			collector.error(
				'citation-structure',
				`Relation ${rel.id} (${rel.kind}) has an incomplete citation — author, work and year must be non-empty: ${JSON.stringify(c)}`,
				{ relationId: rel.id }
			);
		} else {
			// The free-text reference should name the cited author and year.
			const norm = (s: string) => s.toLowerCase().replace(/[–—]/g, '-');
			const ref = norm(rel.reference);
			const authorKey =
				norm(c.author)
					.split(/[\s-]+/)
					.filter(Boolean)
					.pop() ?? '';
			if (
				ref &&
				(!ref.includes(String(c.year)) || (authorKey !== '' && !ref.includes(authorKey)))
			) {
				collector.warning(
					'citation-structure',
					`Relation ${rel.id} (${rel.kind}): reference "${rel.reference}" does not match citation ${c.author} (${c.year})`,
					{ relationId: rel.id }
				);
			}
		}
	}
	for (const ev of rel.evidence) {
		checkEvidence(ev, rel.id, collector);
	}

	// Strictness: when the main status/evidence only covers the non-strict inclusion
	// (lean-verified or partial), the strictness tier must be recorded explicitly via
	// strictStatus — a note merely containing the word "strict" is not evidence.
	if (isStrengthRelation(rel) && rel.strict === true) {
		const needsStrictStatus = rel.status === 'lean-verified' || rel.status === 'partial';
		if (needsStrictStatus && !rel.strictStatus) {
			collector.warning(
				'strictness',
				`Strict relation ${rel.id} (${rel.status}) lacks a strictStatus field. If the evidence proves only the inclusion, set strictStatus (e.g. 'literature-only' with a strictCitation).`,
				{ relationId: rel.id }
			);
		}
		if (rel.strictStatus === 'literature-only' && !rel.strictCitation) {
			collector.error(
				'strictness',
				`Strict relation ${rel.id} has strictStatus 'literature-only' but no strictCitation (author/work/year).`,
				{ relationId: rel.id }
			);
		}
		if (rel.strictStatus && rel.strictStatus !== 'literature-only' && rel.strictCitation) {
			collector.warning(
				'strictness',
				`Strict relation ${rel.id} has a strictCitation but strictStatus is '${rel.strictStatus}' — a citation only applies to 'literature-only'.`,
				{ relationId: rel.id }
			);
		}
		if (rel.strictStatus === 'unverified' || rel.strictStatus === 'unsupported') {
			collector.warning(
				'strictness',
				`Strict relation ${rel.id} has strictStatus '${rel.strictStatus}' — consider removing the strict flag until strictness is evidenced.`,
				{ relationId: rel.id }
			);
		}
		if (rel.strictCitation) {
			const c = rel.strictCitation;
			if (!c.author.trim() || !c.work.trim() || !Number.isInteger(c.year) || c.year <= 0) {
				collector.error(
					'strictness',
					`Strict relation ${rel.id} has an incomplete strictCitation — author, work and year must be non-empty: ${JSON.stringify(c)}`,
					{ relationId: rel.id }
				);
			}
		}
	}
}

function checkCycles(
	relations: CatalogRelation[],
	nodeMap: Map<string, CatalogNode>,
	collector: ReturnType<typeof createIssueCollector>
): void {
	// Build union-find from 'equivalent' relations
	const uf = new UnionFind();
	for (const id of nodeMap.keys()) uf.add(id);
	for (const rel of relations) {
		if (rel.kind !== 'equivalent') continue;
		uf.union(rel.from, rel.to);
	}
	const find = (x: string) => uf.find(x);

	// Build adjacency from strength relations on contracted graph
	const adj = new Map<string, Set<string>>();
	for (const rel of relations) {
		if (!isStrengthRelation(rel)) continue;
		const w = rel.weaker;
		const s = rel.stronger;
		const cw = find(w);
		const cs = find(s);
		if (cw === cs) {
			collector.error(
				'cycle',
				`Strength relation ${rel.id} connects equivalent nodes in the same equivalence class: ${w} → ${s}`,
				{ relationId: rel.id }
			);
			continue;
		}
		let list = adj.get(cw);
		if (!list) {
			list = new Set();
			adj.set(cw, list);
		}
		list.add(cs);
	}

	// Use graphlib to detect cycles on the contracted graph
	const reps = [...nodeMap.keys()].map((id) => find(id));
	const uniqueReps = [...new Set(reps)];
	const contractedEdges: Array<{ from: string; to: string }> = [];
	for (const [from, targets] of adj) {
		for (const to of targets) {
			contractedEdges.push({ from, to });
		}
	}

	const cycles = findCycles(uniqueReps, contractedEdges);
	for (const cycle of cycles) {
		collector.error('cycle', `Cycle detected in strength DAG: ${cycle.join(' → ')}`, {
			nodeId: cycle[0]
		});
	}
}

function checkClusterConsistency(
	nodes: CatalogNode[],
	collector: ReturnType<typeof createIssueCollector>
): void {
	for (const node of nodes) {
		const expected = nodeCluster(node.family);
		if (node.cluster !== expected) {
			collector.error(
				'compatibility',
				`Node ${node.id}: cluster "${node.cluster}" does not match family "${node.family}" (expected "${expected}")`,
				{ nodeId: node.id }
			);
		}
	}
}

function checkDuplicates(
	nodes: CatalogNode[],
	relations: CatalogRelation[],
	collector: ReturnType<typeof createIssueCollector>
): void {
	checkDuplicateIds(nodes, collector, 'duplicate', 'node');
	checkDuplicateIds(relations, collector, 'duplicate', 'relation');

	// Check for duplicate relations (same kind + endpoints)
	const relSig = new Set<string>();
	for (const rel of relations) {
		const a = isStrengthRelation(rel) ? rel.weaker : rel.from;
		const b = isStrengthRelation(rel) ? rel.stronger : rel.to;
		const sig = `${rel.kind}:${a}->${b}`;
		if (relSig.has(sig)) {
			collector.warning('duplicate', `Duplicate relation signature: ${sig} (id=${rel.id})`, {
				relationId: rel.id
			});
		}
		relSig.add(sig);
	}
}

function checkDirectionConvention(
	relations: CatalogRelation[],
	nodeMap: Map<string, CatalogNode>,
	collector: ReturnType<typeof createIssueCollector>
): void {
	for (const rel of relations) {
		if (!isStrengthRelation(rel)) continue;
		const noteLower = rel.note.toLowerCase();
		const extendsMatch = noteLower.match(/(\w+)\s+extends?\s+(\w+)/);
		if (!extendsMatch) continue;

		const nodeA = nodeMap.get(rel.weaker);
		const nodeB = nodeMap.get(rel.stronger);
		if (!nodeA || !nodeB) continue;

		const nameA = nodeA.label.toLowerCase();
		const nameB = nodeB.label.toLowerCase();
		if (!noteLower.includes(nameA) || !noteLower.includes(nameB)) continue;

		const idxA = noteLower.indexOf(nameA);
		const idxB = noteLower.indexOf(nameB);
		if (idxA < idxB && noteLower.includes('extend')) {
			collector.warning(
				'direction',
				`Possible direction reversal in ${rel.id}: note says "${nodeA.label} extends ${nodeB.label}" but catalog has ${nodeA.label} as weaker. Verify from/to convention.`,
				{ relationId: rel.id }
			);
		}
	}
}

/**
 * Check direction conventions per relation kind.
 * Translations follow "embedded ↝ host": the source node is the logic being
 * embedded, the target is the host logic that receives the embedding.
 */
function checkDirectionPerKind(
	relations: CatalogRelation[],
	collector: ReturnType<typeof createIssueCollector>
): void {
	for (const rel of relations) {
		if (isStrengthRelation(rel)) continue;

		// Glivenko translation: CPC ↝ IPC (A ↦ ¬¬A embeds classical into intuitionistic)
		if (rel.kind === 'glivenko-translation') {
			if (rel.from !== 'cpc' || rel.to !== 'ipc') {
				collector.error(
					'direction',
					`Glivenko translation ${rel.id} must be cpc ↝ ipc (A ↦ ¬¬A), got ${rel.from} → ${rel.to}`,
					{ relationId: rel.id }
				);
			}
		}

		// Translation kind: check note for direction hints
		if (rel.kind === 'translation') {
			const noteLower = rel.note.toLowerCase();
			// Check for "embeds X into Y" patterns
			const embedMatch = noteLower.match(/embeds?\s+(\w+)\s+(?:into|in)\s+(\w+)/);
			if (embedMatch) {
				const [, embedded, host] = embedMatch;
				const fromNode = [...rel.from].join('').toLowerCase();
				const toNode = [...rel.to].join('').toLowerCase();
				// Simple heuristic: if note says "embeds A into B" but from/to are reversed, warn
				if (
					(fromNode.includes(embedded) && toNode.includes(host)) ||
					(fromNode.includes(host) && toNode.includes(embedded))
				) {
					const expectedFrom = fromNode.includes(embedded) ? rel.from : rel.to;
					const expectedTo = fromNode.includes(embedded) ? rel.to : rel.from;
					if (rel.from !== expectedFrom || rel.to !== expectedTo) {
						collector.warning(
							'direction',
							`Translation ${rel.id}: note says "embeds ${embedded} into ${host}" but direction is ${rel.from} → ${rel.to}. Expected ${expectedFrom} → ${expectedTo}.`,
							{ relationId: rel.id }
						);
					}
				}
			}
		}
	}
}

/**
 * Check that NonEmptyString fields are actually non-empty.
 */
function checkNonEmptyStrings(
	catalog: LogicCatalog,
	collector: ReturnType<typeof createIssueCollector>
): void {
	const check = (value: string, field: string, id: string, kind: 'node' | 'relation') => {
		if (value === '') {
			collector.error('compatibility', `${kind} ${id}: ${field} must be non-empty`, {
				[kind === 'node' ? 'nodeId' : 'relationId']: id
			});
		}
	};

	for (const node of catalog.nodes) {
		check(node.id, 'id', node.id, 'node');
		check(node.label, 'label', node.id, 'node');
		check(node.subtitle, 'subtitle', node.id, 'node');
		for (const impl of node.implementations) {
			check(impl.file, 'file', node.id, 'node');
		}
	}

	for (const rel of catalog.relations) {
		check(rel.id, 'id', rel.id, 'relation');
		check(rel.note, 'note', rel.id, 'relation');
		for (const ev of rel.evidence) {
			check(ev.file, 'file', rel.id, 'relation');
		}
		if (isStrengthRelation(rel)) {
			check(rel.weaker, 'weaker', rel.id, 'relation');
			check(rel.stronger, 'stronger', rel.id, 'relation');
		} else {
			check(rel.from, 'from', rel.id, 'relation');
			check(rel.to, 'to', rel.id, 'relation');
		}
	}
}

async function main() {
	const catalogPath = resolve(import.meta.dirname, '../src/lib/data/logic-catalog.ts');
	if (!existsSync(catalogPath)) {
		console.error(`Catalog not found: ${catalogPath}`);
		process.exit(1);
	}
	const mod = (await import(catalogPath)) as { default: LogicCatalog };
	const catalog = mod.default;

	const collector = createIssueCollector<string>();
	const nodeMap = new Map(catalog.nodes.map((n) => [n.id, n]));

	// Run all checks
	checkDuplicates(catalog.nodes, catalog.relations, collector);
	checkNonEmptyStrings(catalog, collector);
	checkClusterConsistency(catalog.nodes, collector);
	for (const problem of catalogImplementationProblems(
		catalog,
		rawTreeData as ScannedProjectsPayload
	)) {
		collector.error('repository', problem.message, { nodeId: problem.nodeId });
	}
	for (const problem of infoCatalogRepoProblems(rawInfoData, catalog)) {
		collector.error('repository', problem.message, { nodeId: problem.logicId });
	}
	for (const problem of catalogImplementationDeclarationProblems(catalog)) {
		collector.error('repository', problem.message, { nodeId: problem.nodeId });
	}
	for (const problem of catalogEvidenceReferenceProblems(catalog)) {
		if (problem.severity === 'error') {
			collector.error('missing-evidence', problem.message, { relationId: problem.relationId });
		} else {
			collector.warning('evidence-strength', problem.message, { relationId: problem.relationId });
		}
	}

	for (const node of catalog.nodes) {
		for (const impl of node.implementations) {
			checkImplementation(impl, node.id, collector);
		}
	}

	for (const rel of catalog.relations) {
		checkRelation(rel, nodeMap, collector);
	}

	checkCycles(catalog.relations, nodeMap, collector);
	checkDirectionConvention(catalog.relations, nodeMap, collector);
	checkDirectionPerKind(catalog.relations, collector);

	// Summary info
	const unverifiedRels = catalog.relations.filter((r) => r.status === 'unverified');
	if (unverifiedRels.length > 0) {
		collector.info(
			'missing-evidence',
			`${unverifiedRels.length}/${catalog.relations.length} relations are marked "unverified" (no Lean proof, no literature source checked). Show under unverified toggle.`
		);
	}
	const unsupportedRels = catalog.relations.filter((r) => r.status === 'unsupported');
	if (unsupportedRels.length > 0) {
		collector.info(
			'missing-evidence',
			`${unsupportedRels.length}/${catalog.relations.length} relations are marked "unsupported". These will not appear in the default graph.`
		);
	}

	// Build report
	const leanVerifiedCount = catalog.relations.filter((r) => r.status === 'lean-verified').length;
	const partialCount = catalog.relations.filter((r) => r.status === 'partial').length;
	const literatureOnlyCount = catalog.relations.filter(
		(r) => r.status === 'literature-only'
	).length;
	const unverifiedCount = catalog.relations.filter((r) => r.status === 'unverified').length;
	const unsupportedCount = catalog.relations.filter((r) => r.status === 'unsupported').length;
	const nodesWithImpls = catalog.nodes.filter((n) => n.implementations.length > 0).length;

	const stats = [
		`Catalog: ${catalog.nodes.length} nodes, ${catalog.relations.length} relations`,
		`Relations: ${leanVerifiedCount} lean-verified, ${partialCount} partial, ${literatureOnlyCount} literature-only, ${unverifiedCount} unverified, ${unsupportedCount} unsupported`,
		`Nodes with implementations: ${nodesWithImpls}/${catalog.nodes.length}`
	];

	const report = generateReport(
		collector.issues,
		{
			title: 'LOGIC CATALOG VALIDATION REPORT',
			categoryLabels: {
				repository: '📁 Repository problems',
				'missing-evidence': '🔗 Missing evidence',
				'evidence-strength': '📏 Evidence strength',
				'citation-structure': '🔖 Citation structure',
				direction: '↕️ Direction problems',
				compatibility: '🧩 Compatibility problems',
				strictness: '📐 Strictness problems',
				duplicate: '👯 Duplicate problems',
				'self-loop': '🔄 Self-loops',
				cycle: '🕐 Cycles'
			} satisfies Record<ValidationCategory, string>
		},
		stats
	);

	console.log(report);

	const { errors } = collector.countBySeverity();
	if (errors > 0) process.exit(1);
}

await main();
