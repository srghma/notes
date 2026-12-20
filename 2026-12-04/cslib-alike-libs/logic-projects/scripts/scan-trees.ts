import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { FOUNDATION_PRE_855_ROOT, LEAN_PROJECTS_ROOT, UNITY_LOGIC_REPO_ROOT } from '../src/config';
import { buildLogicZooPayload } from './logic-zoo-builder';
import {
	REPO_IDS,
	type DeclHit,
	type DeclKind,
	type DirNode,
	type FileEntry,
	type LogicInfoPayload,
	type LogicZooRawEdge,
	type RepoId,
	type RepoTree,
	type ScannedProjectsPayload
} from '../src/lib/data/types';

const SOURCE_ROOT = resolve(LEAN_PROJECTS_ROOT);
const FOUNDATION_PRE_855_DIR = resolve(FOUNDATION_PRE_855_ROOT);
const UNITY_LOGIC_REPO_DIR = resolve(UNITY_LOGIC_REPO_ROOT);
const DATA_DIR = resolve(import.meta.dirname, '../src/lib/data');
const TREE_TS_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files.ts');
const INFO_TS_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files-info.ts');
const ZOO_TS_PATH = join(DATA_DIR, 'logic-zoo-graph.ts');
const ARITHMETIC_ZOO_JSON_PATH = join(SOURCE_ROOT, 'Foundation/Zoo/arithmetic.json');

interface RepoSpec {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	logicTargets: string[];
}

const FOUNDATION_TARGETS = [
	'Foundation/Logic',
	'Foundation/Propositional',
	'Foundation/FirstOrder',
	'Foundation/SecondOrder',
	'Foundation/ProvabilityLogic'
];

const REPO_SPECS: RepoSpec[] = [
	{
		id: 'CSwL',
		rootPath: join(SOURCE_ROOT, 'CSwL'),
		codeRoot: 'CSwL',
		logicTargets: ['CSwL/Logic', 'CSwL/ModelChecking.lean', 'CSwL/SeaBattle.lean']
	},
	{
		id: 'Foundation',
		rootPath: join(SOURCE_ROOT, 'Foundation'),
		codeRoot: 'Foundation',
		logicTargets: FOUNDATION_TARGETS
	},
	{
		id: 'Foundation-pre-855',
		rootPath: FOUNDATION_PRE_855_ROOT,
		codeRoot: 'Foundation',
		logicTargets: [
			...FOUNDATION_TARGETS,
			'Foundation/LinearLogic',
			'Foundation/Semantics/CoherenceSpace'
		]
	},
	{
		id: 'alc',
		rootPath: join(SOURCE_ROOT, 'alc'),
		codeRoot: 'Alc',
		logicTargets: ['Alc']
	},
	{
		id: 'cslib',
		rootPath: join(SOURCE_ROOT, 'cslib'),
		codeRoot: 'Cslib',
		logicTargets: ['Cslib/Logics', 'Cslib/Foundations/Logic']
	},
	{
		id: 'cslib-frontier',
		rootPath: join(SOURCE_ROOT, 'cslib-frontier'),
		codeRoot: 'CslibFrontier',
		logicTargets: [
			'CslibFrontier/Logics',
			'CslibFrontier/Foundations/Logic',
			'CslibFrontier/DataStructure/StateTransition/Hoare.lean',
			'CslibFrontier/DataStructure/StateTransition/CostHoare.lean',
			'CslibFrontier/DataStructure/StateTransition/WP.lean',
			'CslibFrontier/Computability/Program/WP.lean'
		]
	},
	{
		id: 'manyvalued',
		rootPath: join(SOURCE_ROOT, 'manyvalued'),
		codeRoot: 'Manyvalued',
		logicTargets: ['Manyvalued/Logics']
	},
	{
		id: 'unity-of-logic',
		rootPath: UNITY_LOGIC_REPO_ROOT,
		codeRoot: 'RequestProject',
		logicTargets: [
			'RequestProject/Logics/Formulas.lean',
			'RequestProject/Logics/Calculi.lean',
			'RequestProject/Logics/Translations.lean',
			'RequestProject/Logics/Diagram.lean'
		]
	}
];

const DECL_RE =
	/^(?:@\[[^\]]+\]\s*)*(?:private\s+|protected\s+|noncomputable\s+)*(inductive|structure|class|abbrev|def)\s+([A-Za-z0-9_.']+)/;
const SKIP_DIRS = new Set(['.git', '.lake', 'node_modules', 'target', 'dist', 'build', '.direnv']);

function runGit(repoDir: string, args: string[]): string {
	try {
		return execFileSync('git', ['-C', repoDir, ...args], { encoding: 'utf8' }).trim();
	} catch {
		return '';
	}
}

function normalizeRemoteUrl(url: string): string {
	if (!url) return '';
	if (url.startsWith('git@github.com:')) {
		return `https://github.com/${url.slice('git@github.com:'.length).replace(/\.git$/, '')}`;
	}
	return url.replace(/\.git$/, '');
}

function countAllLeanFiles(dir: string): number {
	if (!existsSync(dir)) return 0;
	let count = 0;
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name);
		if (entry.isDirectory() && !SKIP_DIRS.has(entry.name)) count += countAllLeanFiles(full);
		else if (entry.isFile() && entry.name.endsWith('.lean')) count += 1;
	}
	return count;
}

function parseLeanFile(repoDir: string, absPath: string): FileEntry {
	const raw = readFileSync(absPath, 'utf8');
	const lines = raw.split(/\r?\n/);
	const decls: DeclHit[] = [];
	for (let i = 0; i < lines.length; i += 1) {
		const match = DECL_RE.exec(lines[i].trim());
		if (!match) continue;
		decls.push({ line: i + 1, kind: match[1] as DeclKind, name: match[2] });
	}
	return {
		name: basename(absPath),
		relPath: relative(repoDir, absPath).replace(/\\/g, '/'),
		lineCount: lines.length,
		decls
	};
}

function scanDirNode(repoDir: string, absDir: string): DirNode {
	const entries = readdirSync(absDir, { withFileTypes: true }).sort((a, b) =>
		a.name.localeCompare(b.name)
	);
	const files: FileEntry[] = [];
	const dirs: DirNode[] = [];
	for (const entry of entries) {
		if (SKIP_DIRS.has(entry.name)) continue;
		const full = join(absDir, entry.name);
		if (entry.isDirectory()) {
			const child = scanDirNode(repoDir, full);
			if (child.fileCount > 0) dirs.push(child);
		} else if (entry.isFile() && entry.name.endsWith('.lean')) {
			files.push(parseLeanFile(repoDir, full));
		}
	}
	const fileCount = files.length + dirs.reduce((sum, dir) => sum + dir.fileCount, 0);
	return {
		name: basename(absDir),
		relPath: relative(repoDir, absDir).replace(/\\/g, '/'),
		fileCount,
		files,
		dirs
	};
}

function collectFilesFromTree(
	nodes: DirNode[],
	out = new Map<string, FileEntry>()
): Map<string, FileEntry> {
	for (const node of nodes) {
		for (const file of node.files) out.set(file.relPath, file);
		collectFilesFromTree(node.dirs, out);
	}
	return out;
}

function scanRepo(spec: RepoSpec): RepoTree {
	const repoDir = spec.rootPath;
	if (!existsSync(repoDir))
		throw new Error(`Repository directory not found: ${repoDir} (${spec.id})`);
	const remoteUrl = normalizeRemoteUrl(runGit(repoDir, ['remote', 'get-url', 'origin']));
	const branch = runGit(repoDir, ['rev-parse', '--abbrev-ref', 'HEAD']) || 'detached';
	const commit = runGit(repoDir, ['rev-parse', '--short=12', 'HEAD']) || 'unknown';
	const totalLeanFiles = countAllLeanFiles(join(repoDir, spec.codeRoot));
	const logicRoots: DirNode[] = [];
	const standaloneFiles: FileEntry[] = [];

	for (const target of spec.logicTargets) {
		const absTarget = join(repoDir, target);
		if (!existsSync(absTarget)) {
			console.warn(`[warn] ${spec.id}: target missing (${target})`);
			continue;
		}
		if (target.endsWith('.lean')) {
			standaloneFiles.push(parseLeanFile(repoDir, absTarget));
			const dirSibling = absTarget.replace(/\.lean$/, '');
			if (
				existsSync(dirSibling) &&
				!logicRoots.some((root) => root.relPath === relative(repoDir, dirSibling))
			) {
				logicRoots.push(scanDirNode(repoDir, dirSibling));
			}
		} else if (
			!logicRoots.some((root) => root.relPath === target || target.startsWith(`${root.relPath}/`))
		) {
			logicRoots.push(scanDirNode(repoDir, absTarget));
			const fileSibling = `${absTarget}.lean`;
			if (existsSync(fileSibling)) standaloneFiles.push(parseLeanFile(repoDir, fileSibling));
		}
	}

	if (standaloneFiles.length > 0) {
		logicRoots.push({
			name: '(root-logic-files)',
			relPath: spec.codeRoot,
			fileCount: standaloneFiles.length,
			files: standaloneFiles,
			dirs: []
		});
	}
	const uniqueFiles = collectFilesFromTree(logicRoots);
	return {
		id: spec.id,
		rootPath: repoDir,
		codeRoot: spec.codeRoot,
		remoteUrl,
		branch,
		commit,
		totalLeanFiles,
		logicFileCount: uniqueFiles.size,
		logicRoots
	};
}

async function syncInfoMetadata(payload: ScannedProjectsPayload): Promise<LogicInfoPayload> {
	if (!existsSync(INFO_TS_PATH)) throw new Error(`Logic metadata is missing: ${INFO_TS_PATH}`);
	const mod = (await import(INFO_TS_PATH)) as { default: LogicInfoPayload };
	const info = structuredClone(mod.default);
	let updatedLines = 0;
	let missingFiles = 0;
	const fileIndex = new Map<RepoId, Map<string, FileEntry>>();
	for (const repoId of REPO_IDS) {
		const repo = payload.repos[repoId];
		if (!repo) throw new Error(`Scanner omitted required repository ${repoId}`);
		fileIndex.set(repoId, collectFilesFromTree(repo.logicRoots));
	}

	for (const logic of info.logics) {
		for (const repoId of REPO_IDS) {
			const cell = logic.repos[repoId];
			if (!cell) throw new Error(`Missing repo cell ${logic.id}/${repoId} in logic metadata`);
			const files = fileIndex.get(repoId)!;
			for (const grammar of cell.grammars) {
				const file = files.get(grammar.file);
				if (!file) {
					console.warn(`[sync-warn] ${logic.id}/${repoId}: missing file ${grammar.file}`);
					missingFiles += 1;
					continue;
				}
				if (grammar.kind === 'doc') continue;
				const declaration =
					file.decls.find((decl) => decl.name === grammar.symbol && decl.kind === grammar.kind) ??
					file.decls.find(
						(decl) => decl.name === grammar.symbol || decl.name.endsWith(`.${grammar.symbol}`)
					);
				if (declaration && declaration.line !== grammar.line) {
					console.log(
						`[sync] ${logic.id}/${repoId} ${grammar.file}: ${grammar.symbol} L${grammar.line} -> L${declaration.line}`
					);
					grammar.line = declaration.line;
					updatedLines += 1;
				}
			}
		}
	}
	if (updatedLines > 0) info.updatedAt = new Date().toISOString();
	writeFileSync(
		INFO_TS_PATH,
		`// This file is auto-generated by scripts/scan-trees.ts. Do not edit manually.\nimport type { LogicInfoPayload } from './types';\n\nexport default ${JSON.stringify(info, null, '\t')} satisfies LogicInfoPayload;\n`,
		'utf8'
	);
	console.log(
		`[sync] verified info TS (line updates=${updatedLines}, missing files=${missingFiles})`
	);
	return info;
}

function generateZooGraph(info: LogicInfoPayload): void {
	if (!existsSync(ARITHMETIC_ZOO_JSON_PATH)) {
		throw new Error(`Arithmetic zoo JSON not found: ${ARITHMETIC_ZOO_JSON_PATH}`);
	}
	const rawArithmeticEdges = JSON.parse(
		readFileSync(ARITHMETIC_ZOO_JSON_PATH, 'utf8')
	) as LogicZooRawEdge[];
	const zoo = buildLogicZooPayload(rawArithmeticEdges, info, ARITHMETIC_ZOO_JSON_PATH);
	writeFileSync(
		ZOO_TS_PATH,
		`// This file is auto-generated by scripts/scan-trees.ts. Do not edit manually.\nimport type { LogicZooPayload } from './types';\n\nexport default ${JSON.stringify(zoo, null, '\t')} satisfies LogicZooPayload;\n`,
		'utf8'
	);
	console.log(
		`[zoo] ${ZOO_TS_PATH} (nodes=${zoo.nodes.length}, edges=${zoo.edges.length}, arithRaw=${zoo.arithmeticRawEdges.length})`
	);
}

async function main(): Promise<void> {
	for (const [name, path] of [
		['LEAN_PROJECTS_ROOT', SOURCE_ROOT],
		['FOUNDATION_PRE_855_ROOT', FOUNDATION_PRE_855_DIR],
		['UNITY_LOGIC_REPO_ROOT', UNITY_LOGIC_REPO_DIR]
	] as const) {
		if (!existsSync(path)) throw new Error(`${name} directory does not exist: ${path}`);
	}
	mkdirSync(DATA_DIR, { recursive: true });
	const repos = {} as Record<RepoId, RepoTree>;
	for (const spec of REPO_SPECS) {
		const tree = scanRepo(spec);
		repos[spec.id] = tree;
		console.log(
			`[scan] ${spec.id.padEnd(20)} ${tree.branch}@${tree.commit} total=${tree.totalLeanFiles} logic=${tree.logicFileCount}`
		);
	}
	const payload: ScannedProjectsPayload = {
		generatedAt: new Date().toISOString(),
		sourceRoot: SOURCE_ROOT,
		repos
	};
	writeFileSync(
		TREE_TS_PATH,
		`// This file is auto-generated by scripts/scan-trees.ts. Do not edit manually.\nimport type { ScannedProjectsPayload } from './types';\n\nexport default ${JSON.stringify(payload, null, '\t')} satisfies ScannedProjectsPayload;\n`,
		'utf8'
	);
	console.log(`[write] ${TREE_TS_PATH}`);
	const info = await syncInfoMetadata(payload);
	generateZooGraph(info);
	execFileSync(
		'./node_modules/.bin/prettier',
		['--write', TREE_TS_PATH, INFO_TS_PATH, ZOO_TS_PATH],
		{
			stdio: 'inherit'
		}
	);
}

await main();
