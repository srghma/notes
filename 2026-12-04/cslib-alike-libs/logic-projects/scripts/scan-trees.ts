import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join, relative, resolve } from 'node:path';
import type {
	DeclHit,
	DeclKind,
	DirNode,
	FileEntry,
	LogicInfoPayload,
	RepoId,
	RepoTree,
	ScannedProjectsPayload
} from '../src/lib/data/types';

const SOURCE_ROOT = resolve(
	process.env.LEAN_PROJECTS_ROOT ??
		'/home/srghma/projects/lean-projects-that-can-have-linear-logics'
);
const DATA_DIR = resolve(import.meta.dirname, '../src/lib/data');
const TREE_JSON_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files.json');
const INFO_JSON_PATH = join(DATA_DIR, 'projects-with-logics-dirs-and-files-info.json');

interface RepoSpec {
	id: RepoId;
	dirName: string;
	codeRoot: string;
	logicTargets: string[];
}

const REPO_SPECS: RepoSpec[] = [
	{
		id: 'CSwL',
		dirName: 'CSwL',
		codeRoot: 'CSwL',
		logicTargets: ['CSwL/Logic', 'CSwL/ModelChecking.lean', 'CSwL/SeaBattle.lean']
	},
	{
		id: 'Foundation',
		dirName: 'Foundation',
		codeRoot: 'Foundation',
		logicTargets: [
			'Foundation/Logic',
			'Foundation/Propositional',
			'Foundation/FirstOrder',
			'Foundation/SecondOrder',
			'Foundation/ProvabilityLogic'
		]
	},
	{
		id: 'alc',
		dirName: 'alc',
		codeRoot: 'Alc',
		logicTargets: ['Alc']
	},
	{
		id: 'cslib',
		dirName: 'cslib',
		codeRoot: 'Cslib',
		logicTargets: ['Cslib/Logics', 'Cslib/Foundations/Logic']
	},
	{
		id: 'cslib-frontier',
		dirName: 'cslib-frontier',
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
		dirName: 'manyvalued',
		codeRoot: 'Manyvalued',
		logicTargets: ['Manyvalued/Logics']
	}
];

const DECL_RE =
	/^(?:@\[[^\]]+\]\s*)*(?:private\s+|protected\s+|noncomputable\s+)*(inductive|structure|class|abbrev|def)\s+([A-Za-z0-9_.']+)/;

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
		return 'https://github.com/' + url.slice('git@github.com:'.length).replace(/\.git$/, '');
	}
	return url.replace(/\.git$/, '');
}

function countAllLeanFiles(dir: string): number {
	if (!existsSync(dir)) return 0;
	let count = 0;
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) {
			count += countAllLeanFiles(full);
		} else if (entry.isFile() && entry.name.endsWith('.lean')) {
			count += 1;
		}
	}
	return count;
}

function parseLeanFile(repoDir: string, absPath: string): FileEntry {
	const raw = readFileSync(absPath, 'utf8');
	const lines = raw.split(/\r?\n/);
	const decls: DeclHit[] = [];

	for (let i = 0; i < lines.length; i += 1) {
		const m = DECL_RE.exec(lines[i].trim());
		if (!m) continue;
		decls.push({
			line: i + 1,
			kind: m[1] as DeclKind,
			name: m[2]
		});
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
		const full = join(absDir, entry.name);
		if (entry.isDirectory()) {
			const child = scanDirNode(repoDir, full);
			if (child.fileCount > 0) dirs.push(child);
		} else if (entry.isFile() && entry.name.endsWith('.lean')) {
			files.push(parseLeanFile(repoDir, full));
		}
	}

	const fileCount = files.length + dirs.reduce((sum, d) => sum + d.fileCount, 0);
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
		for (const f of node.files) out.set(f.relPath, f);
		collectFilesFromTree(node.dirs, out);
	}
	return out;
}

function scanRepo(spec: RepoSpec): RepoTree {
	const repoDir = join(SOURCE_ROOT, spec.dirName);
	if (!existsSync(repoDir)) {
		throw new Error(`Repository directory not found: ${repoDir}`);
	}

	const remoteUrl = normalizeRemoteUrl(runGit(repoDir, ['remote', 'get-url', 'origin']));
	const branch = runGit(repoDir, ['rev-parse', '--abbrev-ref', 'HEAD']) || 'main';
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
			// Also scan sibling folder with same stem if present (e.g. Foundation/Logic.lean)
			const dirSibling = absTarget.replace(/\.lean$/, '');
			if (existsSync(dirSibling)) {
				logicRoots.push(scanDirNode(repoDir, dirSibling));
			}
		} else {
			logicRoots.push(scanDirNode(repoDir, absTarget));
			const fileSibling = `${absTarget}.lean`;
			if (existsSync(fileSibling)) {
				standaloneFiles.push(parseLeanFile(repoDir, fileSibling));
			}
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

function syncInfoMetadata(payload: ScannedProjectsPayload): void {
	if (!existsSync(INFO_JSON_PATH)) return;
	const info = JSON.parse(readFileSync(INFO_JSON_PATH, 'utf8')) as LogicInfoPayload;
	let updatedLines = 0;
	let missingFiles = 0;

	const fileIndex = new Map<RepoId, Map<string, FileEntry>>();
	for (const [repoId, tree] of Object.entries(payload.repos) as [RepoId, RepoTree][]) {
		fileIndex.set(repoId, collectFilesFromTree(tree.logicRoots));
	}

	for (const logic of info.logics) {
		for (const [repoId, cell] of Object.entries(logic.repos) as [
			RepoId,
			(typeof logic.repos)[RepoId]
		][]) {
			const files = fileIndex.get(repoId);
			if (!files) continue;
			for (const g of cell.grammars) {
				const f = files.get(g.file);
				if (!f) {
					console.warn(`[sync-warn] ${logic.id}/${repoId}: missing file ${g.file}`);
					missingFiles += 1;
					continue;
				}
				if (g.kind === 'doc') continue;
				const match =
					f.decls.find((d) => d.name === g.symbol && d.kind === g.kind) ??
					f.decls.find((d) => d.name === g.symbol || d.name.endsWith(`.${g.symbol}`));
				if (match && match.line !== g.line) {
					console.log(
						`[sync] ${logic.id}/${repoId} ${g.file}: ${g.symbol} L${g.line} -> L${match.line}`
					);
					g.line = match.line;
					updatedLines += 1;
				}
			}
		}
	}

	if (updatedLines > 0) {
		info.updatedAt = new Date().toISOString();
		writeFileSync(INFO_JSON_PATH, `${JSON.stringify(info, null, 2)}\n`, 'utf8');
	}
	console.log(
		`[sync] verified info JSON (line updates=${updatedLines}, missing files=${missingFiles})`
	);
}

function main(): void {
	if (!existsSync(SOURCE_ROOT)) {
		console.error(`Source root does not exist: ${SOURCE_ROOT}`);
		process.exit(1);
	}

	mkdirSync(DATA_DIR, { recursive: true });

	const repos = {} as Record<RepoId, RepoTree>;
	for (const spec of REPO_SPECS) {
		const tree = scanRepo(spec);
		repos[spec.id] = tree;
		console.log(
			`[scan] ${spec.id.padEnd(15)} ${tree.branch}@${tree.commit}  total=${tree.totalLeanFiles}  logic=${tree.logicFileCount}`
		);
	}

	const payload: ScannedProjectsPayload = {
		generatedAt: new Date().toISOString(),
		sourceRoot: SOURCE_ROOT,
		repos
	};

	writeFileSync(TREE_JSON_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
	console.log(`[write] ${TREE_JSON_PATH}`);

	syncInfoMetadata(payload);
}

main();
