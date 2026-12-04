import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import type { DirNode, RepoTree } from '../src/lib/data/types';

const DEFAULT_SUI = '/home/srghma/projects/sui';
const DEFAULT_APTOS = '/home/srghma/projects/aptos-core';

const IGNORED_FALLBACK = new Set([
	'.git',
	'node_modules',
	'target',
	'.svelte-kit',
	'dist',
	'build'
]);

function listDirsWithFd(rootDir: string): string[] | null {
	try {
		const stdout = execFileSync(
			'fd',
			['--type', 'd', '--hidden', '--exclude', '.git', '.', rootDir],
			{
				encoding: 'utf8',
				maxBuffer: 128 * 1024 * 1024
			}
		);
		const prefix = rootDir.endsWith('/') ? rootDir : `${rootDir}/`;
		return stdout
			.split('\n')
			.map((line) => line.trim())
			.filter(Boolean)
			.map((line) => (line.startsWith(prefix) ? line.slice(prefix.length) : line))
			.map((line) => line.replace(/\/+$/, ''))
			.filter(Boolean);
	} catch {
		return null;
	}
}

function listDirsFallback(rootDir: string, rel = ''): string[] {
	const abs = rel ? join(rootDir, rel) : rootDir;
	const entries = readdirSync(abs, { withFileTypes: true });
	const out: string[] = [];
	for (const entry of entries) {
		if (!entry.isDirectory() || IGNORED_FALLBACK.has(entry.name)) continue;
		const nextRel = rel ? `${rel}/${entry.name}` : entry.name;
		out.push(nextRel);
		out.push(...listDirsFallback(rootDir, nextRel));
	}
	return out;
}

function readCrateNames(dirAbsPath: string): string[] | undefined {
	const cargoPath = join(dirAbsPath, 'Cargo.toml');
	if (!existsSync(cargoPath)) return undefined;
	try {
		const raw = readFileSync(cargoPath, 'utf8');
		const names: string[] = [];
		for (const match of raw.matchAll(/^name\s*=\s*"([^"]+)"/gm)) {
			const name = match[1];
			if (name && !names.includes(name)) names.push(name);
		}
		return names.length > 0 ? names : undefined;
	} catch {
		return undefined;
	}
}

function buildTree(repoName: string, rawRoot: string): RepoTree {
	const rootPath = resolve(rawRoot);
	if (!existsSync(rootPath)) {
		throw new Error(`Directory does not exist: ${rootPath}`);
	}

	const relDirs = (listDirsWithFd(rootPath) ?? listDirsFallback(rootPath)).sort((a, b) =>
		a.localeCompare(b)
	);

	const root: DirNode = {
		name: repoName,
		path: '',
		crateNames: readCrateNames(rootPath),
		children: []
	};

	const nodeByPath = new Map<string, DirNode>([['', root]]);

	for (const relPath of relDirs) {
		const parts = relPath.split('/');
		let currentPath = '';
		let parent = root;

		for (const part of parts) {
			currentPath = currentPath ? `${currentPath}/${part}` : part;
			let node = nodeByPath.get(currentPath);
			if (!node) {
				node = {
					name: part,
					path: currentPath,
					crateNames: readCrateNames(join(rootPath, currentPath)),
					children: []
				};
				nodeByPath.set(currentPath, node);
				parent.children.push(node);
			}
			parent = node;
		}
	}

	const sortChildren = (node: DirNode) => {
		node.children.sort((a, b) => a.name.localeCompare(b.name));
		for (const child of node.children) sortChildren(child);
	};
	sortChildren(root);

	return {
		repoName,
		rootPath,
		scannedAt: new Date().toISOString(),
		dirCount: relDirs.length,
		root
	};
}

function writeTreeModule(outFile: string, exportName: string, tree: RepoTree) {
	const content = `import type { RepoTree } from './types';

export const ${exportName}: RepoTree = ${JSON.stringify(tree, null, '\t')};
`;
	writeFileSync(outFile, content, 'utf8');
	console.log(`Wrote ${outFile} (${tree.dirCount} dirs from ${tree.rootPath})`);
}

const suiDir = process.argv[2] ?? DEFAULT_SUI;
const aptosDir = process.argv[3] ?? DEFAULT_APTOS;
const outDir = resolve('src/lib/data');
mkdirSync(outDir, { recursive: true });

writeTreeModule(join(outDir, 'sui-tree.ts'), 'suiTree', buildTree('sui', suiDir));
writeTreeModule(
	join(outDir, 'aptos-core-tree.ts'),
	'aptosCoreTree',
	buildTree('aptos-core', aptosDir)
);
