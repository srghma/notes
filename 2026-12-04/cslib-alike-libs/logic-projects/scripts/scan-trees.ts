import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import { FOUNDATION_PRE_855_ROOT, LEAN_PROJECTS_ROOT, UNITY_LOGIC_REPO_ROOT } from '../src/config';
import {
	type DeclHit,
	type DeclKind,
	type DirNode,
	type FileEntry,
	type RepoId,
	type RepoTree,
	type ScannedProjectsPayload
} from '../src/lib/data/types';
import { LEAN_DECL_RE, LEAN_NAMESPACE_RE, LEAN_END_RE } from '../src/lib/utils/regexps';

const SOURCE_ROOT = resolve(LEAN_PROJECTS_ROOT);
const FOUNDATION_PRE_855_DIR = resolve(FOUNDATION_PRE_855_ROOT);
const UNITY_LOGIC_REPO_DIR = resolve(UNITY_LOGIC_REPO_ROOT);
const DATA_DIR = resolve(import.meta.dirname, '../src/lib/data');
const TREE_TS_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files.ts');

interface RepoSpec {
	id: RepoId;
	rootPath: string;
	codeRoot: string;
	logicTargets: string[];
	/** Exact files to index without recursively scanning their sibling directories. */
	logicFiles?: string[];
}

const FOUNDATION_TARGETS = [
	'Foundation/Logic',
	'Foundation/Propositional',
	'Foundation/FirstOrder',
	'Foundation/SecondOrder',
	'Foundation/ProvabilityLogic'
];

const FOUNDATION_PRE_855_TARGETS = [
	'Foundation/Logic',
	'Foundation/Propositional',
	'Foundation/FirstOrder',
	'Foundation/SecondOrder',
	'Foundation/LinearLogic',
	'Foundation/Semantics/CoherenceSpace'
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
		logicTargets: FOUNDATION_PRE_855_TARGETS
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
		logicTargets: ['Cslib/Logics', 'Cslib/Foundations/Logic'],
		logicFiles: [
			'Cslib/Languages/CCS/Basic.lean',
			'Cslib/Languages/CombinatoryLogic/Defs.lean',
			'Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/Basic.lean',
			'Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Basic.lean',
			'Cslib/Languages/StatefulProcesses/Basic.lean',
			'Cslib/Languages/Mech/Choreography/Basic.lean',
			'Cslib/Foundations/RelationAlgebra/Basic.lean'
		]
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
		],
		logicFiles: [
			'CslibFrontier/Computability/Languages/StarFree.lean',
			'CslibFrontier/Languages/LambdaCalculus/PureTypeSystem/Syntax.lean',
			'CslibFrontier/Languages/Imp/Syntax.lean',
			'CslibFrontier/Languages/SQL/Expr.lean',
			'CslibFrontier/Languages/CombinatoryLogic/PartialCombinatoryAlgebra.lean',
			'CslibFrontier/Languages/Probabilistic/OracleComp.lean',
			'CslibFrontier/Foundations/TermRewriting/CriticalPair.lean'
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
			'RequestProject/Logics/Diagram.lean',
			'RequestProject/Relevance',
			'RequestProject/Semantics'
		]
	}
];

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
	let namespace = '';

	for (let i = 0; i < lines.length; i += 1) {
		let line = lines[i];

		// Strip line comments
		const commentIdx = line.indexOf('--');
		if (commentIdx >= 0) line = line.slice(0, commentIdx);

		const trimmed = line.trim();
		if (!trimmed) continue;

		// Track namespaces
		const nsMatch = LEAN_NAMESPACE_RE.exec(trimmed);
		if (nsMatch) {
			namespace = nsMatch[1];
			continue;
		}
		if (LEAN_END_RE.test(trimmed)) {
			namespace = '';
			continue;
		}

		const match = LEAN_DECL_RE.exec(trimmed);
		if (match) {
			const name = match[2];
			const qualified = namespace ? `${namespace}.${name}` : name;
			decls.push({ line: i + 1, kind: match[1] as DeclKind, name: qualified });
			// Also index unqualified name for backward compatibility
			if (qualified !== name) {
				decls.push({ line: i + 1, kind: match[1] as DeclKind, name });
			}
		}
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
	const totalLeanFiles = countAllLeanFiles(repoDir);
	const logicRoots: DirNode[] = [];
	const standaloneFiles: FileEntry[] = [];

	for (const target of spec.logicTargets) {
		const absTarget = join(repoDir, target);
		if (!existsSync(absTarget)) {
			throw new Error(`[scan] ${spec.id}: target missing (${target}) → ${absTarget}`);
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

	for (const target of spec.logicFiles ?? []) {
		const absTarget = join(repoDir, target);
		if (!existsSync(absTarget)) {
			throw new Error(`[scan] ${spec.id}: file missing (${target}) → ${absTarget}`);
		}
		if (!standaloneFiles.some((file) => file.relPath === target)) {
			standaloneFiles.push(parseLeanFile(repoDir, absTarget));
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

function main(): void {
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
	// Note: The hand-curated info file is NOT rewritten by this scanner.
	// The zoo graph is generated separately by scripts/catalog-zoo-builder.ts.
	execFileSync('./node_modules/.bin/prettier', ['--write', TREE_TS_PATH], {
		stdio: 'inherit'
	});
}

main();
