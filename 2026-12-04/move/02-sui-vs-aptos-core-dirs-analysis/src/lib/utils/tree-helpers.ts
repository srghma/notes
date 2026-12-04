import type {
	Counts,
	DirNode,
	FlatTreeRow,
	LinkKind,
	RenderedArrow,
	RepoLink,
	RepoMetadata
} from '../data/types';

export function ancestorsOf(path: string): string[] {
	const out = [''];
	if (!path) return out;
	const parts = path.split('/');
	let cur = '';
	for (let i = 0; i < parts.length - 1; i++) {
		cur = cur ? `${cur}/${parts[i]}` : parts[i];
		out.push(cur);
	}
	return out;
}

export function buildRepoMetadata(
	root: DirNode,
	links: RepoLink[],
	side: 'sui' | 'aptos'
): RepoMetadata {
	const connected = new Set<string>();
	const subtreeHasConn = new Set<string>();
	const counts = new Map<string, Counts>();

	const bump = (p: string, kind: LinkKind) => {
		const prev = counts.get(p) ?? { red: 0, green: 0 };
		if (kind === 'same-history') prev.red += 1;
		else prev.green += 1;
		counts.set(p, prev);
	};

	for (const link of links) {
		const target = side === 'sui' ? link.sui : link.aptos;
		connected.add(target);
		bump(target, link.kind);
		for (const anc of ancestorsOf(target)) {
			bump(anc, link.kind);
		}
	}

	for (const p of connected) {
		subtreeHasConn.add(p);
		for (const anc of ancestorsOf(p)) {
			subtreeHasConn.add(anc);
		}
	}

	if (connected.size > 0) subtreeHasConn.add('');

	const allDirPaths = new Set<string>();
	const walk = (n: DirNode) => {
		allDirPaths.add(n.path);
		for (const c of n.children) walk(c);
	};
	walk(root);

	return { connected, subtreeHasConn, counts, allDirPaths };
}

export function computeDefaultExpanded(connected: ReadonlySet<string>): string[] {
	// Open a directory iff at least one strict descendant is connected.
	const expanded = new Set<string>(['']);
	for (const p of connected) {
		for (const anc of ancestorsOf(p)) {
			expanded.add(anc);
		}
	}
	return [...expanded];
}

export function buildSearchFilter(root: DirNode, query: string): Set<string> | null {
	const trimmed = query.trim().toLowerCase();
	if (!trimmed) return null;
	const visible = new Set<string>(['']);
	const visit = (node: DirNode): boolean => {
		const selfMatch =
			node.path.toLowerCase().includes(trimmed) ||
			(node.crateNames?.some((c) => c.toLowerCase().includes(trimmed)) ?? false);
		let childMatch = false;
		for (const c of node.children) {
			if (visit(c)) childMatch = true;
		}
		if (selfMatch || childMatch) {
			visible.add(node.path);
			return true;
		}
		return false;
	};
	visit(root);
	return visible;
}

export function mergeSearchExpanded(
	baseExpanded: ReadonlySet<string>,
	searchFilter: ReadonlySet<string> | null
): Set<string> {
	const merged = new Set(baseExpanded);
	if (!searchFilter) return merged;
	for (const p of searchFilter) {
		for (const anc of ancestorsOf(p)) {
			merged.add(anc);
		}
	}
	return merged;
}

export function flattenVisibleTree(
	root: DirNode,
	expandedPaths: ReadonlySet<string>,
	subtreeHasConnection: ReadonlySet<string>,
	visibleFilter: ReadonlySet<string> | null,
	onlyConnectedBranches: boolean
): FlatTreeRow[] {
	const rows: FlatTreeRow[] = [];

	const isAllowed = (path: string) => {
		if (visibleFilter && !visibleFilter.has(path)) return false;
		if (onlyConnectedBranches && !subtreeHasConnection.has(path)) return false;
		return true;
	};

	const visit = (node: DirNode, depth: number) => {
		if (!isAllowed(node.path)) return;
		rows.push({
			node,
			depth,
			hasChildren: node.children.length > 0
		});
		if (expandedPaths.has(node.path)) {
			for (const child of node.children) {
				visit(child, depth + 1);
			}
		}
	};

	visit(root, 0);
	return rows;
}

function findNearestRendered(
	map: Map<string, HTMLElement>,
	targetPath: string
): { el: HTMLElement; snapped: boolean } | null {
	const exact = map.get(targetPath);
	if (exact) return { el: exact, snapped: false };
	const parts = targetPath.split('/');
	while (parts.length > 0) {
		parts.pop();
		const anc = parts.join('/');
		const hit = map.get(anc);
		if (hit) return { el: hit, snapped: true };
	}
	return null;
}

export function computeRenderedArrows(
	boardEl: HTMLElement,
	activeLinks: RepoLink[]
): { width: number; height: number; arrows: RenderedArrow[] } {
	const boardRect = boardEl.getBoundingClientRect();
	const suiEls = new Map<string, HTMLElement>();
	const aptosEls = new Map<string, HTMLElement>();

	for (const el of boardEl.querySelectorAll<HTMLElement>('[data-node-side][data-node-path]')) {
		const side = el.dataset.nodeSide;
		const path = el.dataset.nodePath ?? '';
		if (side === 'sui') suiEls.set(path, el);
		else if (side === 'aptos') aptosEls.set(path, el);
	}

	const arrows: RenderedArrow[] = [];
	for (const link of activeLinks) {
		const left = findNearestRendered(suiEls, link.sui);
		const right = findNearestRendered(aptosEls, link.aptos);
		if (!left || !right) continue;

		const lr = left.el.getBoundingClientRect();
		const rr = right.el.getBoundingClientRect();

		arrows.push({
			link,
			x1: lr.right - boardRect.left,
			y1: lr.top + lr.height / 2 - boardRect.top,
			x2: rr.left - boardRect.left,
			y2: rr.top + rr.height / 2 - boardRect.top,
			snappedLeft: left.snapped,
			snappedRight: right.snapped
		});
	}

	return {
		width: boardRect.width,
		height: boardRect.height,
		arrows
	};
}

export function bezierPath(a: RenderedArrow): string {
	const dx = Math.max(48, Math.abs(a.x2 - a.x1) * 0.45);
	return `M ${a.x1} ${a.y1} C ${a.x1 + dx} ${a.y1}, ${a.x2 - dx} ${a.y2}, ${a.x2} ${a.y2}`;
}

export function toStringSet(items: Iterable<string>): Set<string> {
	return new Set(items);
}
