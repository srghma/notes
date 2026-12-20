/**
 * Bootstraps the curated logic catalog from the existing generated data.
 *
 * This is a ONE-TIME migration helper. It reads:
 *   - src/lib/data/logic-zoo-graph.ts          (nodes + edges)
 *   - src/lib/data/projects-with-logics-dirs-and-files-info.ts  (grammar links = implementations)
 *
 * and writes:
 *   - scripts/logic-catalog.generated.ts       (Catalog payload in new schema)
 *
 * After this migration, scripts/logic-catalog.ts should be hand-maintained
 * and this bootstrap script should no longer be needed.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type {
	CatalogNode,
	CatalogRelation,
	EvidenceRef,
	Implementation,
	LogicCatalog,
	LogicInfoPayload,
	LogicZooPayload,
	NodeKind,
	LanguageClass,
	RelationKind,
	RelationStatus,
	RepoId
} from '../src/lib/data/types';

const DATA_DIR = resolve(import.meta.dirname, '../src/lib/data');
const ZOO_TS_PATH = join(DATA_DIR, 'logic-zoo-graph.ts');
const INFO_TS_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files-info.ts');
const CATALOG_OUT = resolve(import.meta.dirname, 'logic-catalog.generated.ts');

// Map old zoo edge types to new relation kinds
function mapEdgeType(type: string): RelationKind {
	switch (type) {
		case 'eq':
			return 'equivalent';
		case 'sub':
			return 'weaker-than';
		case 'ssub':
			return 'strictly-weaker-than';
		case 'translation':
			return 'translation';
		default:
			return 'translation';
	}
}

// Infer node kind from id/label heuristics
function inferNodeKind(id: string, label: string): NodeKind {
	const lower = (id + ' ' + label).toLowerCase();
	if (lower.includes('proof') || lower.includes('resolution') || lower.includes('frege'))
		return 'proof-system';
	if (
		lower.includes('arith') ||
		lower.includes('pa') ||
		lower.includes('sigma') ||
		lower.includes('rho') ||
		lower.includes('tau') ||
		(lower.includes('q') && lower.includes('robinson'))
	)
		return 'theory';
	if (lower.includes('hoare') || lower.includes('wp') || lower.includes('calculus'))
		return 'calculus';
	if (lower.includes('boolean-clones') || lower.includes('polymorphism')) return 'framework';
	if (lower.includes('sea-battle') || lower.includes('cswl')) return 'pedagogical';
	if (lower.includes('vpv') || lower.includes('sazonov')) return 'theory';
	return 'logic';
}

// Infer language class from id
function inferLanguage(id: string): LanguageClass {
	const lower = id.toLowerCase();
	if (lower.includes('arith') || lower.startsWith('arith:')) return 'arithmetic';
	if (lower.includes('fol') || lower.includes('ifol') || lower.includes('fo-'))
		return 'first-order';
	if (
		lower.includes('sol') ||
		lower.includes('mso') ||
		lower.includes('s2s') ||
		lower.includes('word')
	)
		return 'second-order';
	if (lower.includes('hol')) return 'higher-order';
	if (
		lower.includes('modal') ||
		lower.includes('alc') ||
		lower.includes('hml') ||
		lower.includes('btl') ||
		lower.includes('prov:')
	)
		return 'modal';
	if (lower.includes('ltl') || lower.includes('temporal')) return 'temporal';
	if (
		lower.includes('cll') ||
		lower.includes('mll') ||
		lower.includes('mell') ||
		lower.includes('ill') ||
		lower.includes('ille') ||
		lower.includes('linear')
	)
		return 'linear';
	if (
		lower.includes('k3') ||
		lower.includes('lp') ||
		lower.includes('fde') ||
		lower.includes('many')
	)
		return 'many-valued';
	if (lower.includes('hoare') || lower.includes('wp') || lower.includes('real-arith'))
		return 'program';
	if (
		lower.includes('cpc') ||
		lower.includes('ipc') ||
		lower.includes('mpc') ||
		lower.includes('qbf') ||
		lower.includes('ile')
	)
		return 'propositional';
	return 'other';
}

async function main() {
	// Load existing generated data
	const zooMod = (await import(ZOO_TS_PATH)) as { default: LogicZooPayload };
	const infoMod = (await import(INFO_TS_PATH)) as { default: LogicInfoPayload };
	const zoo = zooMod.default;
	const info = infoMod.default;

	// Build a map from logicInfoId -> implementations (from grammar links)
	const implMap = new Map<string, Implementation[]>();
	for (const logic of info.logics) {
		const impls: Implementation[] = [];
		for (const repoId of Object.keys(logic.repos) as RepoId[]) {
			const cell = logic.repos[repoId];
			if (!cell.present) continue;
			for (const grammar of cell.grammars) {
				if (grammar.kind === 'doc') continue;
				impls.push({
					repo: repoId,
					file: grammar.file,
					declaration: grammar.symbol,
					line: grammar.line,
					status:
						cell.status === 'pedagogical'
							? 'pedagogical'
							: cell.status === 'complete'
								? 'verified'
								: 'partial',
					note: grammar.gist
				});
			}
		}
		implMap.set(logic.id, impls);
	}

	// Convert zoo nodes to catalog nodes
	const nodes: CatalogNode[] = zoo.nodes.map((zn) => {
		const impls = zn.logicInfoId ? (implMap.get(zn.logicInfoId) ?? []) : [];
		return {
			id: zn.id,
			label: zn.label,
			subtitle: zn.subtitle,
			kind: inferNodeKind(zn.id, zn.label),
			language: inferLanguage(zn.id),
			family: zn.family,
			cluster: zn.cluster,
			implementations: impls,
			goedelIncompleteness: zn.goedelIncompleteness,
			notes: zn.sourceNote
		};
	});

	// Convert zoo edges to catalog relations
	const relations: CatalogRelation[] = zoo.edges.map((ze, idx) => {
		const kind = mapEdgeType(ze.type);
		const isStrength = kind === 'weaker-than' || kind === 'strictly-weaker-than';
		const evidence: EvidenceRef[] = [];
		// Try to find evidence from the source note or label
		if (ze.note) {
			// Parse file:line patterns from notes like "Foundation/ProvabilityLogic/Example.lean:31-32"
			const match = ze.note.match(/([A-Za-z0-9_\/.-]+\.lean):(\d+)/);
			if (match) {
				evidence.push({
					repo: 'Foundation' as RepoId,
					file: match[1],
					declaration: '',
					line: parseInt(match[2], 10)
				});
			}
		}
		const rel: CatalogRelation = {
			id: ze.id,
			kind,
			evidence,
			status: evidence.length > 0 ? 'verified' : 'unverified',
			note: ze.note
		};
		if (isStrength) {
			// Old convention: from = weaker, to = stronger (arithmetic JSON)
			// But some manual edges may have it reversed. We'll flag this in validation.
			rel.weaker = ze.from;
			rel.stronger = ze.to;
		} else {
			rel.from = ze.from;
			rel.to = ze.to;
		}
		return rel;
	});

	const catalog: LogicCatalog = {
		schemaVersion: 1,
		nodes,
		relations
	};

	writeFileSync(
		CATALOG_OUT,
		`// AUTO-GENERATED by scripts/build-catalog.ts (one-time migration).\n// After review, hand-maintain scripts/logic-catalog.ts instead.\nimport type { LogicCatalog } from '../src/lib/data/types';\n\nexport default ${JSON.stringify(catalog, null, '\t')} satisfies LogicCatalog;\n`,
		'utf8'
	);

	console.log(`[catalog] wrote ${CATALOG_OUT}`);
	console.log(`[catalog] nodes=${nodes.length} relations=${relations.length}`);
	console.log(
		`[catalog] nodes with implementations=${nodes.filter((n) => n.implementations.length > 0).length}`
	);
	console.log(
		`[catalog] relations with evidence=${relations.filter((r) => r.evidence.length > 0).length}`
	);
}

await main();
