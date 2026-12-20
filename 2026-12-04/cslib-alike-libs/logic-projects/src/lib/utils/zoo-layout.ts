import type { LogicZooEdge, LogicZooNode } from '#lib/data/types';
import {
	computeEquivalenceClasses,
	buildAdjacencyGraph,
	assignLayers,
	adjustLeafRanks,
	buildLayers,
	minimizeCrossings,
	assignCoordinates,
	horizontalEdgePath,
	verticalEdgePath,
	equivalenceChainPath,
	DEFAULT_LAYOUT_CONFIG,
	type LayoutConfig,
	type PositionedNode,
	type LaidOutEdge
} from '#lib/utils/layout';

export interface PositionedZooNode extends PositionedNode<LogicZooNode> {}

export interface LaidOutZooEdge extends LaidOutEdge<LogicZooEdge> {}

export interface ZooLayoutResult {
	width: number;
	height: number;
	nodes: PositionedZooNode[];
	nodeMap: Map<string, PositionedZooNode>;
	edges: LaidOutZooEdge[];
}

const ZOO_LAYOUT_CONFIG: LayoutConfig = {
	...DEFAULT_LAYOUT_CONFIG,
	nodeWidthFn: (node) => {
		const n = node as { label: string; repos?: unknown[] };
		const repos = Array.isArray(n.repos) ? n.repos : [];
		const textW = Math.max(n.label.length * 7.8 + 26, repos.length * 28 + 20);
		return Math.min(230, Math.max(122, Math.ceil(textW)));
	}
};

export function computeZooLayout(
	nodes: LogicZooNode[],
	edges: LogicZooEdge[],
	strongerTop: boolean
): ZooLayoutResult {
	const nodeMap = new Map(nodes.map((n) => [n.id, n]));

	if (nodes.length === 0) {
		return {
			width: 600,
			height: 300,
			nodes: [],
			nodeMap: new Map(),
			edges: []
		};
	}

	// 1. Equivalence classes from 'eq' edges
	const classMembers = computeEquivalenceClasses(nodes, edges, 'eq');
	const reps = Array.from(classMembers.keys());

	// Build a find function from the equivalence classes
	const idToRep = new Map<string, string>();
	for (const [rep, members] of classMembers) {
		for (const m of members) idToRep.set(m, rep);
	}
	const find = (id: string) => idToRep.get(id) ?? id;

	// 2. Build adjacency graph from 'sub'/'ssub' edges
	const { downAdj, upAdj, inDeg } = buildAdjacencyGraph(
		reps,
		edges,
		find,
		(e) => e.type === 'sub' || e.type === 'ssub',
		(e) =>
			strongerTop ? { from: find(e.to), to: find(e.from) } : { from: find(e.from), to: find(e.to) }
	);

	// 3. Assign layers via longest-path layering
	const rankOf = assignLayers(reps, downAdj, upAdj, inDeg);

	// 4. Adjust leaf ranks for translation edges
	adjustLeafRanks(reps, rankOf, downAdj, upAdj, (rep) => {
		return edges
			.filter((e) => e.type === 'translation' && (find(e.from) === rep || find(e.to) === rep))
			.map((e) => (find(e.from) === rep ? find(e.to) : find(e.from)));
	});

	// 5. Build and sort layers
	const layers = buildLayers(reps, rankOf, classMembers, nodeMap, ZOO_LAYOUT_CONFIG.clusterOrder);

	// 6. Minimize crossings via barycenter heuristic
	minimizeCrossings(layers, downAdj, upAdj, 4);

	// 7. Assign coordinates
	const { positionedNodes, posMap, maxLayerWidth } = assignCoordinates(
		layers,
		classMembers,
		nodeMap,
		ZOO_LAYOUT_CONFIG
	);

	// 8. Generate SVG paths for equivalence chain edges
	const laidOutEdges: LaidOutZooEdge[] = [];
	for (const rep of reps) {
		const members = classMembers.get(rep)!;
		if (members.length < 2) continue;
		for (let i = 0; i < members.length - 1; i++) {
			const a = posMap.get(members[i])!;
			const b = posMap.get(members[i + 1])!;
			const repEdge =
				edges.find(
					(e) =>
						e.type === 'eq' &&
						((e.from === members[i] && e.to === members[i + 1]) ||
							(e.to === members[i] && e.from === members[i + 1]))
				) ??
				edges.find(
					(e) =>
						e.type === 'eq' &&
						(e.from === members[i] ||
							e.to === members[i] ||
							e.from === members[i + 1] ||
							e.to === members[i + 1])
				);
			if (repEdge) {
				const { path, labelX, labelY } = equivalenceChainPath(a, b);
				laidOutEdges.push({
					edge: {
						...repEdge,
						id: `eq-chain-${members[i]}-${members[i + 1]}`,
						from: members[i],
						to: members[i + 1]
					},
					path,
					labelX,
					labelY
				});
			}
		}
	}

	// 9. Generate SVG paths for non-eq edges
	for (const e of edges) {
		if (e.type === 'eq') continue;
		const srcNode =
			e.type === 'translation'
				? posMap.get(e.from)!
				: strongerTop
					? posMap.get(e.to)!
					: posMap.get(e.from)!;
		const dstNode =
			e.type === 'translation'
				? posMap.get(e.to)!
				: strongerTop
					? posMap.get(e.from)!
					: posMap.get(e.to)!;

		let result: { path: string; labelX: number; labelY: number };
		if (srcNode.rank === dstNode.rank) {
			result = horizontalEdgePath(srcNode, dstNode);
		} else {
			result = verticalEdgePath(srcNode, dstNode);
		}

		laidOutEdges.push({ edge: e, ...result });
	}

	const normMaxRank = layers.length - 1;
	return {
		width: maxLayerWidth + ZOO_LAYOUT_CONFIG.padX * 2,
		height:
			ZOO_LAYOUT_CONFIG.padY * 2 +
			(normMaxRank + 1) * ZOO_LAYOUT_CONFIG.nodeHeight +
			normMaxRank * ZOO_LAYOUT_CONFIG.rankGap,
		nodes: positionedNodes,
		nodeMap: posMap,
		edges: laidOutEdges
	};
}
