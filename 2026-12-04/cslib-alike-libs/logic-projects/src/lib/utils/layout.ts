/**
 * Generic layout computation utilities for hierarchical graph visualization.
 * Extracted from zoo-layout.ts for reuse across different graph types.
 */
import type { ZooCluster } from '#lib/data/types';
import { UnionFind } from '#lib/utils/graph';

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface LayoutNode {
	id: string;
	label: string;
	cluster: ZooCluster;
}

export interface LayoutEdge {
	from: string;
	to: string;
	type: string;
}

export interface PositionedNode<T = unknown> {
	node: T;
	x: number;
	y: number;
	width: number;
	height: number;
	rank: number;
}

export interface LaidOutEdge<T = unknown> {
	edge: T;
	path: string;
	labelX: number;
	labelY: number;
}

export interface LayoutConfig {
	nodeHeight: number;
	rankGap: number;
	nodeGap: number;
	memberGap: number;
	padX: number;
	padY: number;
	minLayerWidth: number;
	clusterOrder: Record<ZooCluster, number>;
	nodeWidthFn: (node: { id: string; label: string; [key: string]: unknown }) => number;
}

export interface LayoutResult<T = unknown, E = unknown> {
	width: number;
	height: number;
	nodes: PositionedNode<T>[];
	nodeMap: Map<string, PositionedNode<T>>;
	edges: LaidOutEdge<E>[];
}

// ─────────────────────────────────────────────────────────────────────────────
// Default configuration
// ─────────────────────────────────────────────────────────────────────────────

export const DEFAULT_LAYOUT_CONFIG: LayoutConfig = {
	nodeHeight: 56,
	rankGap: 72,
	nodeGap: 20,
	memberGap: 28,
	padX: 48,
	padY: 42,
	minLayerWidth: 820,
	clusterOrder: {
		'propositional-linear': 0,
		'temporal-manyvalued': 1,
		'modal-provability': 2,
		'fol-sol-hol': 3,
		arithmetic: 4
	},
	nodeWidthFn: (node) => {
		const label = String(node.label ?? '');
		const textW = label.length * 7.8 + 26;
		return Math.min(230, Math.max(122, Math.ceil(textW)));
	}
};
// Equivalence class computation
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compute equivalence classes from 'eq' edges using union-find.
 * Returns a map from representative → sorted list of member IDs.
 */
export function computeEquivalenceClasses<T extends { id: string }>(
	nodes: T[],
	edges: Array<{ from: string; to: string; type: string }>,
	eqEdgeType = 'eq'
): Map<string, string[]> {
	const uf = new UnionFind();
	for (const n of nodes) uf.add(n.id);
	for (const e of edges) {
		if (e.type !== eqEdgeType) continue;
		uf.union(e.from, e.to);
	}

	const classMembers = new Map<string, string[]>();
	for (const n of nodes) {
		const rep = uf.find(n.id);
		const arr = classMembers.get(rep) ?? [];
		arr.push(n.id);
		classMembers.set(rep, arr);
	}

	// Sort members for deterministic ordering
	for (const [rep, members] of classMembers) {
		if (members.length > 2) {
			members.sort((a, b) => a.localeCompare(b));
			classMembers.set(rep, members);
		}
	}

	return classMembers;
}

// ─────────────────────────────────────────────────────────────────────────────
// Adjacency graph building
// ─────────────────────────────────────────────────────────────────────────────

export interface AdjacencyGraph {
	downAdj: Map<string, Set<string>>;
	upAdj: Map<string, Set<string>>;
	inDeg: Map<string, number>;
}

/**
 * Build adjacency lists from class-level edges.
 * Edges are contracted: if from/to are in the same equivalence class, skip.
 */
export function buildAdjacencyGraph<T extends { from: string; to: string; type: string }>(
	reps: string[],
	edges: T[],
	find: (id: string) => string,
	edgeFilter: (e: T) => boolean,
	directionFn: (e: T) => { from: string; to: string }
): AdjacencyGraph {
	const downAdj = new Map<string, Set<string>>();
	const upAdj = new Map<string, Set<string>>();
	const inDeg = new Map<string, number>();

	for (const r of reps) {
		downAdj.set(r, new Set());
		upAdj.set(r, new Set());
		inDeg.set(r, 0);
	}

	const addEdge = (from: string, to: string) => {
		if (from === to) return;
		const d = downAdj.get(from);
		if (!d) return;
		if (!d.has(to)) {
			d.add(to);
			upAdj.get(to)?.add(from);
			inDeg.set(to, (inDeg.get(to) ?? 0) + 1);
		}
	};

	for (const e of edges) {
		if (!edgeFilter(e)) continue;
		const { from, to } = directionFn(e);
		const rf = find(from);
		const rt = find(to);
		addEdge(rf, rt);
	}

	return { downAdj, upAdj, inDeg };
}

// ─────────────────────────────────────────────────────────────────────────────
// Layer assignment (longest-path layering via Kahn's algorithm)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Assign ranks to nodes using longest-path layering.
 * Returns a map from node ID to rank (layer index).
 */
export function assignLayers(
	reps: string[],
	downAdj: Map<string, Set<string>>,
	upAdj: Map<string, Set<string>>,
	inDeg: Map<string, number>
): Map<string, number> {
	const rankOf = new Map<string, number>();
	for (const r of reps) rankOf.set(r, 0);

	const queue: string[] = [];
	const degCopy = new Map(inDeg);
	for (const r of reps) {
		if ((degCopy.get(r) ?? 0) === 0) queue.push(r);
	}

	// Kahn's topological sort with longest-path rank update
	while (queue.length > 0) {
		const u = queue.shift()!;
		const ru = rankOf.get(u) ?? 0;
		for (const v of downAdj.get(u) ?? []) {
			if ((rankOf.get(v) ?? 0) < ru + 1) rankOf.set(v, ru + 1);
			const nv = (degCopy.get(v) ?? 1) - 1;
			degCopy.set(v, nv);
			if (nv === 0) queue.push(v);
		}
	}

	return rankOf;
}

/**
 * Adjust ranks for leaf nodes with translation edges.
 * Leaf nodes connected via translations get ranked near their targets.
 */
export function adjustLeafRanks(
	reps: string[],
	rankOf: Map<string, number>,
	downAdj: Map<string, Set<string>>,
	upAdj: Map<string, Set<string>>,
	translationTargets: (rep: string) => string[]
): void {
	const maxRank = Math.max(0, ...rankOf.values());
	const reverseOrder = [...reps].sort((a, b) => (rankOf.get(b) ?? 0) - (rankOf.get(a) ?? 0));

	for (const u of reverseOrder) {
		const children = Array.from(downAdj.get(u) ?? []);
		if (children.length > 0) {
			const minChildRank = Math.min(...children.map((c) => rankOf.get(c) ?? 0));
			rankOf.set(u, Math.max(rankOf.get(u) ?? 0, minChildRank - 1));
		} else if ((upAdj.get(u)?.size ?? 0) === 0) {
			const targets = translationTargets(u).filter(
				(other) => (downAdj.get(other)?.size ?? 0) > 0 || (upAdj.get(other)?.size ?? 0) > 0
			);
			if (targets.length > 0) {
				const avg = Math.round(
					targets.reduce((s, t) => s + (rankOf.get(t) ?? 0), 0) / targets.length
				);
				rankOf.set(u, Math.min(maxRank, Math.max(0, avg)));
			}
		}
	}

	// Normalize: shift so minimum rank is 0
	const minR = Math.min(...rankOf.values());
	for (const [k, v] of rankOf) rankOf.set(k, v - minR);
}

// ─────────────────────────────────────────────────────────────────────────────
// Layer ordering and sorting
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Group nodes into layers and sort by cluster then label.
 */
export function buildLayers<T extends { id: string; label: string; cluster: ZooCluster }>(
	reps: string[],
	rankOf: Map<string, number>,
	classMembers: Map<string, string[]>,
	nodeMap: Map<string, T>,
	clusterOrder: Record<ZooCluster, number>
): string[][] {
	const normMaxRank = Math.max(0, ...rankOf.values());
	const layers: string[][] = Array.from({ length: normMaxRank + 1 }, () => []);

	for (const rep of reps) {
		layers[rankOf.get(rep) ?? 0].push(rep);
	}

	for (const layer of layers) {
		layer.sort((a, b) => {
			const na = nodeMap.get(classMembers.get(a)![0])!;
			const nb = nodeMap.get(classMembers.get(b)![0])!;
			const dc = clusterOrder[na.cluster] - clusterOrder[nb.cluster];
			return dc !== 0 ? dc : na.label.localeCompare(nb.label);
		});
	}

	return layers;
}

/**
 * Barycenter crossing minimization: iteratively sort layers by average
 * position of neighbors in adjacent layers.
 */
export function minimizeCrossings(
	layers: string[][],
	downAdj: Map<string, Set<string>>,
	upAdj: Map<string, Set<string>>,
	iterations = 4
): void {
	const posInLayer = new Map<string, number>();
	const refreshLayerPos = () => {
		for (const layer of layers) {
			layer.forEach((rep, idx) => posInLayer.set(rep, idx));
		}
	};
	refreshLayerPos();

	const barycenter = (neighbors: string[], self: string): number => {
		if (neighbors.length === 0) return posInLayer.get(self) ?? 0;
		return neighbors.reduce((s, x) => s + (posInLayer.get(x) ?? 0), 0) / neighbors.length;
	};

	for (let iter = 0; iter < iterations; iter++) {
		// Downward pass
		for (let r = 1; r < layers.length; r++) {
			layers[r].sort((a, b) => {
				const ba = barycenter(Array.from(upAdj.get(a) ?? []), a);
				const bb = barycenter(Array.from(upAdj.get(b) ?? []), b);
				return ba - bb;
			});
			refreshLayerPos();
		}
		// Upward pass
		for (let r = layers.length - 2; r >= 0; r--) {
			layers[r].sort((a, b) => {
				const ba = barycenter(Array.from(downAdj.get(a) ?? []), a);
				const bb = barycenter(Array.from(downAdj.get(b) ?? []), b);
				return ba - bb;
			});
			refreshLayerPos();
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Coordinate assignment
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Assign x/y coordinates to all nodes based on layers.
 */
export function assignCoordinates<T extends { id: string; label: string }>(
	layers: string[][],
	classMembers: Map<string, string[]>,
	nodeMap: Map<string, T>,
	config: LayoutConfig
): {
	positionedNodes: PositionedNode<T>[];
	posMap: Map<string, PositionedNode<T>>;
	layerWidths: number[];
	maxLayerWidth: number;
} {
	// Compute layer widths
	const layerWidths = layers.map((layer) => {
		let w = 0;
		layer.forEach((rep, idx) => {
			const members = classMembers.get(rep)!;
			members.forEach((mid, mIdx) => {
				w += config.nodeWidthFn(nodeMap.get(mid)!);
				if (mIdx < members.length - 1) w += config.memberGap;
			});
			if (idx < layer.length - 1) w += config.nodeGap;
		});
		return w;
	});

	const maxLayerWidth = Math.max(config.minLayerWidth, ...layerWidths);
	const positionedNodes: PositionedNode<T>[] = [];
	const posMap = new Map<string, PositionedNode<T>>();

	layers.forEach((layer, rIdx) => {
		const lw = layerWidths[rIdx];
		let curX = config.padX + (maxLayerWidth - lw) / 2;
		const y = config.padY + rIdx * (config.nodeHeight + config.rankGap);

		layer.forEach((rep, idx) => {
			const members = classMembers.get(rep)!;
			members.forEach((mid, mIdx) => {
				const node = nodeMap.get(mid)!;
				const w = config.nodeWidthFn(node);
				const p: PositionedNode<T> = {
					node,
					x: curX,
					y,
					width: w,
					height: config.nodeHeight,
					rank: rIdx
				};
				positionedNodes.push(p);
				posMap.set(mid, p);
				curX += w + (mIdx < members.length - 1 ? config.memberGap : 0);
			});
			if (idx < layer.length - 1) curX += config.nodeGap;
		});
	});

	return { positionedNodes, posMap, layerWidths, maxLayerWidth };
}

// ─────────────────────────────────────────────────────────────────────────────
// SVG path generation
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generate SVG path for a horizontal edge (same rank).
 */
export function horizontalEdgePath(
	src: PositionedNode,
	dst: PositionedNode,
	arcHeight = -34
): { path: string; labelX: number; labelY: number } {
	const srcCx = src.x + src.width / 2;
	const dstCx = dst.x + dst.width / 2;
	const x1 = srcCx < dstCx ? src.x + src.width : src.x;
	const x2 = srcCx < dstCx ? dst.x : dst.x + dst.width;
	const y1 = src.y + src.height / 2;
	const y2 = dst.y + dst.height / 2;
	const mx = (x1 + x2) / 2;
	const my = y1 + arcHeight;
	return {
		path: `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`,
		labelX: mx,
		labelY: y1 + arcHeight * 0.55
	};
}

/**
 * Generate SVG path for a vertical edge (different ranks).
 */
export function verticalEdgePath(
	src: PositionedNode,
	dst: PositionedNode
): { path: string; labelX: number; labelY: number } {
	const srcCx = src.x + src.width / 2;
	const dstCx = dst.x + dst.width / 2;

	if (src.y > dst.y) {
		// Edge goes upward
		const x1 = srcCx;
		const y1 = src.y;
		const x2 = dstCx;
		const y2 = dst.y + dst.height;
		const dy = Math.abs(y2 - y1) * 0.48;
		return {
			path: `M ${x1} ${y1} C ${x1} ${y1 - dy}, ${x2} ${y2 + dy}, ${x2} ${y2}`,
			labelX: (x1 + x2) / 2,
			labelY: (y1 + y2) / 2
		};
	} else {
		// Edge goes downward
		const x1 = srcCx;
		const y1 = src.y + src.height;
		const x2 = dstCx;
		const y2 = dst.y;
		const dy = Math.max(24, Math.abs(y2 - y1) * 0.48);
		return {
			path: `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`,
			labelX: (x1 + x2) / 2,
			labelY: (y1 + y2) / 2
		};
	}
}

/**
 * Generate a double-line path for equivalence class chain edges.
 */
export function equivalenceChainPath(
	a: PositionedNode,
	b: PositionedNode
): { path: string; labelX: number; labelY: number } {
	const x1 = a.x + a.width;
	const x2 = b.x;
	const ym = a.y + a.height / 2;
	return {
		path: `M ${x1} ${ym - 2} L ${x2} ${ym - 2} M ${x1} ${ym + 2} L ${x2} ${ym + 2}`,
		labelX: (x1 + x2) / 2,
		labelY: ym - 8
	};
}
