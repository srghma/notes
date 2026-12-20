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
import { join, resolve } from 'node:path';
import { LEAN_PROJECTS_ROOT, FOUNDATION_PRE_855_ROOT, UNITY_LOGIC_REPO_ROOT } from '../src/config';
import {
	isStrengthRelation,
	type CatalogNode,
	type CatalogRelation,
	type EvidenceRef,
	type Implementation,
	type LogicCatalog,
	type RepoId,
	type ValidationCategory
} from '../src/lib/data/types';
import { UnionFind, findCycles } from '../src/lib/utils/graph';
import {
	createFileScanner,
	createIssueCollector,
	checkDuplicateIds,
	checkLineRange,
	checkDeclarationExists,
	generateReport,
	type ValidationIssue
} from '../src/lib/utils/validation';

// Repo roots. Grammar file paths are relative to the repo root and already
// include the code root prefix (e.g. "Foundation/FirstOrder/...", "CSwL/Logic/...").
const REPO_ROOTS: Record<RepoId, string> = {
	CSwL: join(LEAN_PROJECTS_ROOT, 'CSwL'),
	Foundation: join(LEAN_PROJECTS_ROOT, 'Foundation'),
	'Foundation-pre-855': FOUNDATION_PRE_855_ROOT,
	alc: join(LEAN_PROJECTS_ROOT, 'alc'),
	cslib: join(LEAN_PROJECTS_ROOT, 'cslib'),
	'cslib-frontier': join(LEAN_PROJECTS_ROOT, 'cslib-frontier'),
	manyvalued: join(LEAN_PROJECTS_ROOT, 'manyvalued'),
	'unity-of-logic': UNITY_LOGIC_REPO_ROOT
};

const { getFileEntry } = createFileScanner(REPO_ROOTS);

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

	checkDeclarationExists(
		impl.declaration,
		filePath,
		entry,
		collector,
		'repository',
		{ nodeId },
		3,
		impl.line
	);
}

function checkEvidence(
	ev: EvidenceRef,
	relationId: string,
	collector: ReturnType<typeof createIssueCollector>
): void {
	const entry = getFileEntry(ev.repo, ev.file);
	const filePath = `${ev.repo}/${ev.file}`;

	if (!checkLineRange(filePath, ev.line, entry, collector, 'missing-evidence', { relationId })) {
		return;
	}

	if (ev.declaration && !entry.decls.has(ev.declaration)) {
		collector.warning(
			'missing-evidence',
			`Evidence declaration "${ev.declaration}" not found in ${filePath}`,
			{ relationId }
		);
	}
}

function checkRelation(
	rel: CatalogRelation,
	nodeMap: Map<string, CatalogNode>,
	collector: ReturnType<typeof createIssueCollector>
): void {
	// Rejected relations are quarantined — skip all checks
	if (rel.status === 'rejected') return;

	// Resolve endpoints
	let endpointA: string | undefined;
	let endpointB: string | undefined;

	if (isStrengthRelation(rel.kind)) {
		endpointA = rel.weaker;
		endpointB = rel.stronger;
		if (!endpointA || !endpointB) {
			collector.error(
				'direction',
				`Strength relation ${rel.id} (${rel.kind}) missing weaker/stronger endpoints (has from=${rel.from}, to=${rel.to})`,
				{ relationId: rel.id }
			);
			return;
		}
	} else {
		endpointA = rel.from;
		endpointB = rel.to;
		if (!endpointA || !endpointB) {
			collector.error(
				'direction',
				`Relation ${rel.id} (${rel.kind}) missing from/to endpoints (has weaker=${rel.weaker}, stronger=${rel.stronger})`,
				{ relationId: rel.id }
			);
			return;
		}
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
	if (isStrengthRelation(rel.kind) && nodeA && nodeB) {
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
	if (rel.status === 'verified' && rel.evidence.length === 0) {
		collector.error(
			'missing-evidence',
			`Relation ${rel.id} (${rel.kind}) is marked "verified" but has no evidence references`,
			{ relationId: rel.id }
		);
	}
	for (const ev of rel.evidence) {
		checkEvidence(ev, rel.id, collector);
	}

	// Strictness check
	if (rel.kind === 'strictly-weaker-than' && rel.status === 'verified') {
		const hasStrictnessNote =
			rel.note?.toLowerCase().includes('strict') ||
			rel.hypotheses?.toLowerCase().includes('strict') ||
			rel.evidence.some((ev) => {
				const entry = getFileEntry(ev.repo, ev.file);
				if (!entry.exists) return false;
				const line = entry.lines[ev.line - 1] ?? '';
				return /strict|SStrict|ssub|⪱|proper/i.test(line);
			});
		if (!hasStrictnessNote) {
			collector.warning(
				'strictness',
				`Strict relation ${rel.id} lacks explicit strictness evidence. Only non-strict inclusion may be proved.`,
				{ relationId: rel.id }
			);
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
		if (rel.status === 'rejected') continue;
		if (rel.kind !== 'equivalent') continue;
		const a = rel.from ?? rel.weaker;
		const b = rel.to ?? rel.stronger;
		if (!a || !b) continue;
		uf.union(a, b);
	}
	const find = (x: string) => uf.find(x);

	// Build adjacency from strength relations on contracted graph
	const adj = new Map<string, Set<string>>();
	for (const rel of relations) {
		if (rel.status === 'rejected') continue;
		if (!isStrengthRelation(rel.kind)) continue;
		const w = rel.weaker;
		const s = rel.stronger;
		if (!w || !s) continue;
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
		const a = rel.weaker ?? rel.from;
		const b = rel.stronger ?? rel.to;
		if (!a || !b) continue;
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
		if (!isStrengthRelation(rel.kind)) continue;
		if (!rel.note) continue;
		const noteLower = rel.note.toLowerCase();
		const extendsMatch = noteLower.match(/(\w+)\s+extends?\s+(\w+)/);
		if (!extendsMatch) continue;

		const nodeA = nodeMap.get(rel.weaker ?? '');
		const nodeB = nodeMap.get(rel.stronger ?? '');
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

async function main() {
	const catalogPath = resolve(import.meta.dirname, 'logic-catalog.ts');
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

	// Summary info
	const unverifiedRels = catalog.relations.filter((r) => r.status === 'unverified');
	if (unverifiedRels.length > 0) {
		collector.info(
			'missing-evidence',
			`${unverifiedRels.length}/${catalog.relations.length} relations have no evidence and are marked "unverified". None can appear in the default graph.`
		);
	}

	// Build report
	const verifiedCount = catalog.relations.filter((r) => r.status === 'verified').length;
	const unverifiedCount = catalog.relations.filter((r) => r.status === 'unverified').length;
	const rejectedCount = catalog.relations.filter((r) => r.status === 'rejected').length;
	const nodesWithImpls = catalog.nodes.filter((n) => n.implementations.length > 0).length;

	const stats = [
		`Catalog: ${catalog.nodes.length} nodes, ${catalog.relations.length} relations`,
		`Relations: ${verifiedCount} verified, ${unverifiedCount} unverified, ${rejectedCount} rejected`,
		`Nodes with implementations: ${nodesWithImpls}/${catalog.nodes.length}`
	];

	const report = generateReport(
		collector.issues,
		{
			title: 'LOGIC CATALOG VALIDATION REPORT',
			categoryLabels: {
				repository: '📁 Repository problems',
				'missing-evidence': '🔗 Missing evidence',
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
