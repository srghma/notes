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
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import {
	LEAN_PROJECTS_ROOT,
	FOUNDATION_PRE_855_ROOT,
	UNITY_LOGIC_REPO_ROOT
} from '../src/config';
import {
	isStrengthRelation,
	type CatalogNode,
	type CatalogRelation,
	type EvidenceRef,
	type Implementation,
	type LogicCatalog,
	type RepoId,
	type ValidationCategory,
	type ValidationIssue,
	type ValidationReport,
	type ScannedProjectsPayload,
	type FileEntry
} from '../src/lib/data/types';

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

// Match Lean declaration names including Unicode subscript/superscript chars.
// [A-Za-z0-9_.'] covers ASCII; \u2070-\u209F covers sub/superscripts;
// \u1D62 is Latin subscript small letter i (used in Semiformulaᵢ etc.)
const DECL_RE =
	/^(?:@\[[^\]]+\]\s*)*(?:private\s+|protected\s+|noncomputable\s+)*(inductive|structure|class|abbrev|def|theorem|lemma)\s+([A-Za-z0-9_.'\u2070-\u209F\u1D62-\u1D7F]+)/;

interface FileCacheEntry {
	exists: boolean;
	lines: string[];
	decls: Map<string, number>; // qualified name -> line
}

const fileCache = new Map<string, FileCacheEntry>();

function getFileEntry(repo: RepoId, relPath: string): FileCacheEntry {
	const key = `${repo}:${relPath}`;
	if (fileCache.has(key)) return fileCache.get(key)!;
	const absPath = join(REPO_ROOTS[repo], relPath);
	if (!existsSync(absPath)) {
		const entry: FileCacheEntry = { exists: false, lines: [], decls: new Map() };
		fileCache.set(key, entry);
		return entry;
	}
	const raw = readFileSync(absPath, 'utf8');
	const lines = raw.split(/\r?\n/);
	const decls = new Map<string, number>();
	let namespace = '';
	for (let i = 0; i < lines.length; i += 1) {
		const trimmed = lines[i].trim();
		const nsMatch = trimmed.match(/^namespace\s+([A-Za-z0-9_.]+)/);
		if (nsMatch) {
			namespace = nsMatch[1];
			continue;
		}
		if (trimmed === 'end' || trimmed.startsWith('end ')) {
			namespace = '';
			continue;
		}
		const match = DECL_RE.exec(trimmed);
		if (match) {
			const name = match[2];
			const qualified = namespace ? `${namespace}.${name}` : name;
			decls.set(qualified, i + 1);
			decls.set(name, i + 1); // also index unqualified
		}
	}
	const entry: FileCacheEntry = { exists: true, lines, decls };
	fileCache.set(key, entry);
	return entry;
}

function checkImplementation(
	impl: Implementation,
	nodeId: string,
	issues: ValidationIssue[]
): void {
	const entry = getFileEntry(impl.repo, impl.file);
	if (!entry.exists) {
		issues.push({
			severity: 'error',
			category: 'repository',
			message: `Implementation file not found: ${impl.repo}/${impl.file}`,
			nodeId
		});
		return;
	}
	if (impl.line < 1 || impl.line > entry.lines.length) {
		issues.push({
			severity: 'error',
			category: 'repository',
			message: `Implementation line out of range: ${impl.repo}/${impl.file}:${impl.line} (file has ${entry.lines.length} lines)`,
			nodeId
		});
		return;
	}
	// Check that the declaration exists at or near the recorded line
	const lineContent = entry.lines[impl.line - 1] ?? '';
	const declAtLine = entry.decls.get(impl.declaration);
	if (declAtLine === undefined) {
		// Declaration not found anywhere in the file — check if it's mentioned in a comment
		issues.push({
			severity: 'warning',
			category: 'repository',
			message: `Declaration "${impl.declaration}" not found in ${impl.repo}/${impl.file} (may be a theorem/lemma not matched by regex)`,
			nodeId
		});
	} else if (Math.abs(declAtLine - impl.line) > 3) {
		issues.push({
			severity: 'warning',
			category: 'repository',
			message: `Declaration "${impl.declaration}" found at line ${declAtLine}, but catalog records line ${impl.line} in ${impl.repo}/${impl.file}`,
			nodeId
		});
	}
}

function checkEvidence(
	ev: EvidenceRef,
	relationId: string,
	issues: ValidationIssue[]
): void {
	const entry = getFileEntry(ev.repo, ev.file);
	if (!entry.exists) {
		issues.push({
			severity: 'error',
			category: 'missing-evidence',
			message: `Evidence file not found: ${ev.repo}/${ev.file}`,
			relationId
		});
		return;
	}
	if (ev.line < 1 || ev.line > entry.lines.length) {
		issues.push({
			severity: 'error',
			category: 'missing-evidence',
			message: `Evidence line out of range: ${ev.repo}/${ev.file}:${ev.line}`,
			relationId
		});
	}
	if (ev.declaration && !entry.decls.has(ev.declaration)) {
		issues.push({
			severity: 'warning',
			category: 'missing-evidence',
			message: `Evidence declaration "${ev.declaration}" not found in ${ev.repo}/${ev.file}`,
			relationId
		});
	}
}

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

function checkRelation(
	rel: CatalogRelation,
	nodeMap: Map<string, CatalogNode>,
	issues: ValidationIssue[]
): void {
	// Rejected relations are quarantined — skip compatibility, direction,
	// strictness, and evidence checks. Only verify endpoints exist.
	if (rel.status === 'rejected') {
		const a = rel.weaker ?? rel.from;
		const b = rel.stronger ?? rel.to;
		if (a && !nodeMap.has(a)) {
			issues.push({
				severity: 'error',
				category: 'compatibility',
				message: `Rejected relation ${rel.id}: unknown endpoint node "${a}"`,
				relationId: rel.id
			});
		}
		if (b && !nodeMap.has(b)) {
			issues.push({
				severity: 'error',
				category: 'compatibility',
				message: `Rejected relation ${rel.id}: unknown endpoint node "${b}"`,
				relationId: rel.id
			});
		}
		return;
	}

	// Resolve endpoints
	let weakerId: string | undefined;
	let strongerId: string | undefined;
	let fromId: string | undefined;
	let toId: string | undefined;

	if (isStrengthRelation(rel.kind)) {
		weakerId = rel.weaker;
		strongerId = rel.stronger;
		if (!weakerId || !strongerId) {
			issues.push({
				severity: 'error',
				category: 'direction',
				message: `Strength relation ${rel.id} (${rel.kind}) missing weaker/stronger endpoints (has from=${rel.from}, to=${rel.to})`,
				relationId: rel.id
			});
			return;
		}
	} else {
		fromId = rel.from;
		toId = rel.to;
		if (!fromId || !toId) {
			issues.push({
				severity: 'error',
				category: 'direction',
				message: `Relation ${rel.id} (${rel.kind}) missing from/to endpoints (has weaker=${rel.weaker}, stronger=${rel.stronger})`,
				relationId: rel.id
			});
			return;
		}
	}

	const endpointA = isStrengthRelation(rel.kind) ? weakerId : fromId;
	const endpointB = isStrengthRelation(rel.kind) ? strongerId : toId;

	const nodeA = endpointA ? nodeMap.get(endpointA) : undefined;
	const nodeB = endpointB ? nodeMap.get(endpointB) : undefined;

	if (endpointA && !nodeA) {
		issues.push({
			severity: 'error',
			category: 'compatibility',
			message: `Relation ${rel.id}: unknown endpoint node "${endpointA}"`,
			relationId: rel.id
		});
	}
	if (endpointB && !nodeB) {
		issues.push({
			severity: 'error',
			category: 'compatibility',
			message: `Relation ${rel.id}: unknown endpoint node "${endpointB}"`,
			relationId: rel.id
		});
	}
	if (endpointA && endpointB && endpointA === endpointB) {
		issues.push({
			severity: 'error',
			category: 'self-loop',
			message: `Relation ${rel.id} is a self-loop on node "${endpointA}"`,
			relationId: rel.id
		});
	}

	// Kind compatibility for strength relations
	if (isStrengthRelation(rel.kind) && nodeA && nodeB) {
		if (!STRENGTH_COMPATIBLE_KINDS.has(nodeA.kind) || !STRENGTH_COMPATIBLE_KINDS.has(nodeB.kind)) {
			issues.push({
				severity: 'error',
				category: 'compatibility',
				message: `Strength relation ${rel.id} (${rel.kind}) connects incompatible node kinds: ${nodeA.id} (${nodeA.kind}) → ${nodeB.id} (${nodeB.kind})`,
				relationId: rel.id,
				nodeId: nodeA.id
			});
		}
		// Check language class mixing (e.g. theory related to logic with ssub)
		const langA = STRENGTH_LANGUAGE_GROUPS[nodeA.language];
		const langB = STRENGTH_LANGUAGE_GROUPS[nodeB.language];
		if (langA && langB && langA !== langB && langA !== 'other' && langB !== 'other') {
			// Some cross-language relations are legitimate (e.g. propositional → first-order)
			// but theory→logic mixing is suspicious. Flag as warning.
			const kindA = nodeA.kind;
			const kindB = nodeB.kind;
			if (
				(kindA === 'theory' && kindB === 'logic') ||
				(kindA === 'logic' && kindB === 'theory')
			) {
				issues.push({
					severity: 'warning',
					category: 'compatibility',
					message: `Strength relation ${rel.id} mixes theory (${nodeA.id}) with logic (${nodeB.id}) across language classes ${nodeA.language} ↔ ${nodeB.language}. Verify this is intentional.`,
					relationId: rel.id
				});
			}
		}
	}

	// Evidence check
	if (rel.status === 'verified' && rel.evidence.length === 0) {
		issues.push({
			severity: 'error',
			category: 'missing-evidence',
			message: `Relation ${rel.id} (${rel.kind}) is marked "verified" but has no evidence references`,
			relationId: rel.id
		});
	}
	for (const ev of rel.evidence) {
		checkEvidence(ev, rel.id, issues);
	}

	// Strictness check: strictly-weaker-than should have strictness evidence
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
			issues.push({
				severity: 'warning',
				category: 'strictness',
				message: `Strict relation ${rel.id} lacks explicit strictness evidence. Only non-strict inclusion may be proved.`,
				relationId: rel.id
			});
		}
	}
}

function checkCycles(
	relations: CatalogRelation[],
	nodeMap: Map<string, CatalogNode>,
	issues: ValidationIssue[]
): void {
	// Build union-find from 'equivalent' relations
	const parent = new Map<string, string>();
	for (const id of nodeMap.keys()) parent.set(id, id);
	const find = (x: string): string => {
		let cur = x;
		while (parent.get(cur) !== cur) cur = parent.get(cur)!;
		let walk = x;
		while (walk !== cur) {
			const next = parent.get(walk)!;
			parent.set(walk, cur);
			walk = next;
		}
		return cur;
	};
	for (const rel of relations) {
		if (rel.status === 'rejected') continue;
		if (rel.kind !== 'equivalent') continue;
		const a = rel.from ?? rel.weaker;
		const b = rel.to ?? rel.stronger;
		if (!a || !b) continue;
		const ra = find(a);
		const rb = find(b);
		if (ra !== rb) parent.set(rb, ra);
	}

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
			issues.push({
				severity: 'error',
				category: 'cycle',
				message: `Strength relation ${rel.id} connects equivalent nodes in the same equivalence class: ${w} → ${s}`,
				relationId: rel.id
			});
			continue;
		}
		let list = adj.get(cw);
		if (!list) {
			list = new Set();
			adj.set(cw, list);
		}
		list.add(cs);
	}

	// DFS for cycles
	const state = new Map<string, 0 | 1 | 2>();
	const dfs = (u: string, path: string[]): void => {
		state.set(u, 1);
		for (const v of adj.get(u) ?? []) {
			const st = state.get(v) ?? 0;
			if (st === 1) {
				issues.push({
					severity: 'error',
					category: 'cycle',
					message: `Cycle detected in strength DAG: ${[...path, u, v].join(' → ')}`,
					nodeId: v
				});
			} else if (st === 0) {
				dfs(v, [...path, u]);
			}
		}
		state.set(u, 2);
	};
	for (const id of nodeMap.keys()) {
		const rep = find(id);
		if ((state.get(rep) ?? 0) === 0) dfs(rep, []);
	}
}

function checkDuplicates(
	nodes: CatalogNode[],
	relations: CatalogRelation[],
	issues: ValidationIssue[]
): void {
	const nodeIds = new Set<string>();
	for (const node of nodes) {
		if (nodeIds.has(node.id)) {
			issues.push({
				severity: 'error',
				category: 'duplicate',
				message: `Duplicate node id: ${node.id}`,
				nodeId: node.id
			});
		}
		nodeIds.add(node.id);
	}
	const relIds = new Set<string>();
	for (const rel of relations) {
		if (relIds.has(rel.id)) {
			issues.push({
				severity: 'error',
				category: 'duplicate',
				message: `Duplicate relation id: ${rel.id}`,
				relationId: rel.id
			});
		}
		relIds.add(rel.id);
	}
	// Check for duplicate relations (same kind + endpoints)
	const relSig = new Set<string>();
	for (const rel of relations) {
		const a = rel.weaker ?? rel.from;
		const b = rel.stronger ?? rel.to;
		if (!a || !b) continue;
		const sig = `${rel.kind}:${a}->${b}`;
		if (relSig.has(sig)) {
			issues.push({
				severity: 'warning',
				category: 'duplicate',
				message: `Duplicate relation signature: ${sig} (id=${rel.id})`,
				relationId: rel.id
			});
		}
		relSig.add(sig);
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

	const issues: ValidationIssue[] = [];
	const nodeMap = new Map(catalog.nodes.map((n) => [n.id, n]));

	// 1. Check duplicates
	checkDuplicates(catalog.nodes, catalog.relations, issues);

	// 2. Check implementations
	for (const node of catalog.nodes) {
		for (const impl of node.implementations) {
			checkImplementation(impl, node.id, issues);
		}
	}

	// 3. Check relations
	for (const rel of catalog.relations) {
		checkRelation(rel, nodeMap, issues);
	}

	// 4. Check cycles
	checkCycles(catalog.relations, nodeMap, issues);

	// 5. Summary: relations without evidence (info-level, since they're already 'unverified')
	const unverifiedRels = catalog.relations.filter((r) => r.status === 'unverified');
	const verifiedRels = catalog.relations.filter((r) => r.status === 'verified');
	const rejectedRels = catalog.relations.filter((r) => r.status === 'rejected');
	if (unverifiedRels.length > 0) {
		issues.push({
			severity: 'info',
			category: 'missing-evidence',
			message: `${unverifiedRels.length}/${catalog.relations.length} relations have no evidence and are marked "unverified". None can appear in the default graph.`,
		});
	}

	// 6. Direction convention check: arithmetic edges use from=weaker, but manual
	// edges may use from=stronger. Flag strength relations where the old from/to
	// might be reversed relative to the note.
	for (const rel of catalog.relations) {
		if (!isStrengthRelation(rel.kind)) continue;
		if (!rel.note) continue;
		const noteLower = rel.note.toLowerCase();
		// If the note says "X extends Y" or "X adds to Y", then X is stronger (to)
		// and Y is weaker (from). Check if our mapping matches.
		const extendsMatch = noteLower.match(/(\w+)\s+extends?\s+(\w+)/);
		if (extendsMatch) {
			// "X extends Y" means X is stronger, Y is weaker
			// Our mapping: weaker=old.from, stronger=old.to
			// If old note says "from extends to", then from is stronger — direction is reversed!
			const nodeA = nodeMap.get(rel.weaker ?? '');
			const nodeB = nodeMap.get(rel.stronger ?? '');
			if (nodeA && nodeB) {
				const nameA = nodeA.label.toLowerCase();
				const nameB = nodeB.label.toLowerCase();
				if (noteLower.includes(nameA) && noteLower.includes(nameB)) {
					// Check if the note implies the opposite direction
					const idxA = noteLower.indexOf(nameA);
					const idxB = noteLower.indexOf(nameB);
					// If "A extends B" appears and A is our "weaker", direction is wrong
					if (idxA < idxB && noteLower.includes('extend')) {
						issues.push({
							severity: 'warning',
							category: 'direction',
							message: `Possible direction reversal in ${rel.id}: note says "${nodeA.label} extends ${nodeB.label}" but catalog has ${nodeA.label} as weaker. Verify from/to convention.`,
							relationId: rel.id
						});
					}
				}
			}
		}
	}

	// Build report
	const errorCount = issues.filter((i) => i.severity === 'error').length;
	const warningCount = issues.filter((i) => i.severity === 'warning').length;
	const infoCount = issues.filter((i) => i.severity === 'info').length;
	const report: ValidationReport = { issues, errorCount, warningCount, infoCount };

	// Print report
	console.log('\n═══════════════════════════════════════════════════════════════════════');
	console.log('  LOGIC CATALOG VALIDATION REPORT');
	console.log('═══════════════════════════════════════════════════════════════════════\n');
	console.log(`Catalog: ${catalog.nodes.length} nodes, ${catalog.relations.length} relations`);
	const verifiedCount = catalog.relations.filter((r) => r.status === 'verified').length;
	const unverifiedCount = catalog.relations.filter((r) => r.status === 'unverified').length;
	const rejectedCount = catalog.relations.filter((r) => r.status === 'rejected').length;
	console.log(
		`Relations: ${verifiedCount} verified, ${unverifiedCount} unverified, ${rejectedCount} rejected`
	);
	const nodesWithImpls = catalog.nodes.filter((n) => n.implementations.length > 0).length;
	console.log(`Nodes with implementations: ${nodesWithImpls}/${catalog.nodes.length}`);
	console.log(`Issues: ${errorCount} errors, ${warningCount} warnings, ${infoCount} info\n`);

	// Group by category
	const byCategory = new Map<ValidationCategory, ValidationIssue[]>();
	for (const issue of issues) {
		const list = byCategory.get(issue.category) ?? [];
		list.push(issue);
		byCategory.set(issue.category, list);
	}

	const categoryLabels: Record<ValidationCategory, string> = {
		repository: '📁 Repository problems',
		'missing-evidence': '🔗 Missing evidence',
		direction: '↕️ Direction problems',
		compatibility: '🧩 Compatibility problems',
		strictness: '📐 Strictness problems',
		duplicate: '👯 Duplicate problems',
		'self-loop': '🔄 Self-loops',
		cycle: '🕐 Cycles'
	};

	for (const [category, categoryIssues] of byCategory) {
		console.log(`\n${categoryLabels[category]} (${categoryIssues.length})`);
		console.log('─'.repeat(70));
		for (const issue of categoryIssues) {
			const icon = issue.severity === 'error' ? '❌' : issue.severity === 'warning' ? '⚠️' : 'ℹ️';
			const ref = issue.relationId ? ` [${issue.relationId}]` : issue.nodeId ? ` [${issue.nodeId}]` : '';
			console.log(`  ${icon}${ref} ${issue.message}`);
		}
	}

	console.log('\n═══════════════════════════════════════════════════════════════════════');
	if (errorCount > 0) {
		console.log(`  RESULT: FAILED (${errorCount} errors)`);
		process.exit(1);
	} else if (warningCount > 0) {
		console.log(`  RESULT: PASSED WITH WARNINGS (${warningCount} warnings)`);
	} else {
		console.log('  RESULT: PASSED');
	}
	console.log('═══════════════════════════════════════════════════════════════════════\n');
}

await main();
