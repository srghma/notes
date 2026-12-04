export interface DirNode {
	name: string;
	path: string; // relative path without leading/trailing slash; "" for root
	crateNames?: string[];
	children: DirNode[];
}

export interface RepoTree {
	repoName: string;
	rootPath: string;
	scannedAt: string;
	dirCount: number;
	root: DirNode;
}

export type LinkKind = 'same-history' | 'do-same';

export interface RepoLink {
	id: string;
	kind: LinkKind;
	sui: string;
	aptos: string;
	label: string;
	reason: string;
}

export interface Counts {
	red: number;
	green: number;
}

export interface RepoMetadata {
	connected: Set<string>;
	subtreeHasConn: Set<string>;
	counts: Map<string, Counts>;
	allDirPaths: Set<string>;
}

export interface FlatTreeRow {
	node: DirNode;
	depth: number;
	hasChildren: boolean;
}

export interface RenderedArrow {
	link: RepoLink;
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	snappedLeft: boolean;
	snappedRight: boolean;
}
