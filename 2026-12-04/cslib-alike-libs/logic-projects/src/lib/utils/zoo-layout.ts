import type { LogicZooEdge, LogicZooNode, ZooCluster } from '#lib/data/types';

export interface PositionedZooNode {
	node: LogicZooNode;
	x: number;
	y: number;
	width: number;
	height: number;
	rank: number;
}

export interface LaidOutZooEdge {
	edge: LogicZooEdge;
	path: string;
	labelX: number;
	labelY: number;
}

export interface ZooLayoutResult {
	width: number;
	height: number;
	nodes: PositionedZooNode[];
	nodeMap: Map<string, PositionedZooNode>;
	edges: LaidOutZooEdge[];
}

function nodeWidthFor(node: LogicZooNode): number {
	const textW = Math.max(node.label.length * 7.8 + 26, node.repos.length * 28 + 20);
	return Math.min(230, Math.max(122, Math.ceil(textW)));
}

export function computeZooLayout(
	nodes: LogicZooNode[],
	edges: LogicZooEdge[],
	strongerTop: boolean
): ZooLayoutResult {
	const nodeMap = new Map(nodes.map((n) => [n.id, n]));
	const nodeHeight = 56;
	const rankGap = 72;
	const nodeGap = 20;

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
	const parent = new Map<string, string>();
	for (const n of nodes) parent.set(n.id, n.id);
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
	for (const e of edges) {
		if (e.type !== 'eq') continue;
		const ra = find(e.from);
		const rb = find(e.to);
		if (ra !== rb) parent.set(rb, ra);
	}

	const classMembers = new Map<string, string[]>();
	for (const n of nodes) {
		const rep = find(n.id);
		const arr = classMembers.get(rep) ?? [];
		arr.push(n.id);
		classMembers.set(rep, arr);
	}

	for (const [rep, members] of classMembers) {
		if (members.length <= 2) continue;
		members.sort((a, b) => a.localeCompare(b));
		classMembers.set(rep, members);
	}

	const reps = Array.from(classMembers.keys());
	const downAdj = new Map<string, Set<string>>();
	const upAdj = new Map<string, Set<string>>();
	const inDeg = new Map<string, number>();
	for (const r of reps) {
		downAdj.set(r, new Set());
		upAdj.set(r, new Set());
		inDeg.set(r, 0);
	}

	const addClassEdge = (topRep: string, botRep: string) => {
		if (topRep === botRep) return;
		const d = downAdj.get(topRep)!;
		if (!d.has(botRep)) {
			d.add(botRep);
			upAdj.get(botRep)!.add(topRep);
			inDeg.set(botRep, (inDeg.get(botRep) ?? 0) + 1);
		}
	};

	for (const e of edges) {
		if (e.type !== 'sub' && e.type !== 'ssub') continue;
		const rf = find(e.from);
		const rt = find(e.to);
		if (strongerTop) addClassEdge(rt, rf);
		else addClassEdge(rf, rt);
	}

	// Longest-path layering via Kahn's topological sort
	const rankOf = new Map<string, number>();
	for (const r of reps) rankOf.set(r, 0);
	const queue: string[] = [];
	const degCopy = new Map(inDeg);
	for (const r of reps) {
		if ((degCopy.get(r) ?? 0) === 0) queue.push(r);
	}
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

	const maxRank = Math.max(0, ...rankOf.values());
	const reverseOrder = [...reps].sort((a, b) => (rankOf.get(b) ?? 0) - (rankOf.get(a) ?? 0));
	for (const u of reverseOrder) {
		const children = Array.from(downAdj.get(u) ?? []);
		if (children.length > 0) {
			const minChildRank = Math.min(...children.map((c) => rankOf.get(c) ?? 0));
			rankOf.set(u, Math.max(rankOf.get(u) ?? 0, minChildRank - 1));
		} else if ((upAdj.get(u)?.size ?? 0) === 0) {
			const transTargets = edges
				.filter((e) => e.type === 'translation' && (find(e.from) === u || find(e.to) === u))
				.map((e) => (find(e.from) === u ? find(e.to) : find(e.from)))
				.filter(
					(other) => (downAdj.get(other)?.size ?? 0) > 0 || (upAdj.get(other)?.size ?? 0) > 0
				);
			if (transTargets.length > 0) {
				const avg = Math.round(
					transTargets.reduce((s, t) => s + (rankOf.get(t) ?? 0), 0) / transTargets.length
				);
				rankOf.set(u, Math.min(maxRank, Math.max(0, avg)));
			}
		}
	}

	const minR = Math.min(...rankOf.values());
	for (const [k, v] of rankOf) rankOf.set(k, v - minR);

	const normMaxRank = Math.max(0, ...rankOf.values());
	const layers: string[][] = Array.from({ length: normMaxRank + 1 }, () => []);
	const clusterOrder: Record<ZooCluster, number> = {
		'propositional-linear': 0,
		'temporal-manyvalued': 1,
		'modal-provability': 2,
		'fol-sol-hol': 3,
		arithmetic: 4
	};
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

	// 2. Barycenter crossing minimization
	const posInLayer = new Map<string, number>();
	const refreshLayerPos = () => {
		for (const layer of layers) {
			layer.forEach((rep, idx) => posInLayer.set(rep, idx));
		}
	};
	refreshLayerPos();

	for (let iter = 0; iter < 4; iter++) {
		for (let r = 1; r < layers.length; r++) {
			layers[r].sort((a, b) => {
				const pa = Array.from(upAdj.get(a) ?? []);
				const pb = Array.from(upAdj.get(b) ?? []);
				const ba =
					pa.length > 0
						? pa.reduce((s, x) => s + (posInLayer.get(x) ?? 0), 0) / pa.length
						: (posInLayer.get(a) ?? 0);
				const bb =
					pb.length > 0
						? pb.reduce((s, x) => s + (posInLayer.get(x) ?? 0), 0) / pb.length
						: (posInLayer.get(b) ?? 0);
				return ba - bb;
			});
			refreshLayerPos();
		}
		for (let r = layers.length - 2; r >= 0; r--) {
			layers[r].sort((a, b) => {
				const ca = Array.from(downAdj.get(a) ?? []);
				const cb = Array.from(downAdj.get(b) ?? []);
				const ba =
					ca.length > 0
						? ca.reduce((s, x) => s + (posInLayer.get(x) ?? 0), 0) / ca.length
						: (posInLayer.get(a) ?? 0);
				const bb =
					cb.length > 0
						? cb.reduce((s, x) => s + (posInLayer.get(x) ?? 0), 0) / cb.length
						: (posInLayer.get(b) ?? 0);
				return ba - bb;
			});
			refreshLayerPos();
		}
	}

	// 3. Coordinate assignment
	const layerWidths = layers.map((layer) => {
		let w = 0;
		layer.forEach((rep, idx) => {
			const members = classMembers.get(rep)!;
			members.forEach((mid, mIdx) => {
				w += nodeWidthFor(nodeMap.get(mid)!);
				if (mIdx < members.length - 1) w += 28;
			});
			if (idx < layer.length - 1) w += nodeGap;
		});
		return w;
	});

	const maxLayerWidth = Math.max(820, ...layerWidths);
	const padX = 48;
	const padY = 42;
	const positionedNodes: PositionedZooNode[] = [];
	const posMap = new Map<string, PositionedZooNode>();

	layers.forEach((layer, rIdx) => {
		const lw = layerWidths[rIdx];
		let curX = padX + (maxLayerWidth - lw) / 2;
		const y = padY + rIdx * (nodeHeight + rankGap);

		layer.forEach((rep, idx) => {
			const members = classMembers.get(rep)!;
			members.forEach((mid, mIdx) => {
				const node = nodeMap.get(mid)!;
				const w = nodeWidthFor(node);
				const p: PositionedZooNode = {
					node,
					x: curX,
					y,
					width: w,
					height: nodeHeight,
					rank: rIdx
				};
				positionedNodes.push(p);
				posMap.set(mid, p);
				curX += w + (mIdx < members.length - 1 ? 28 : 0);
			});
			if (idx < layer.length - 1) curX += nodeGap;
		});
	});

	// 4. SVG paths
	const laidOutEdges: LaidOutZooEdge[] = [];
	for (const rep of reps) {
		const members = classMembers.get(rep)!;
		if (members.length < 2) continue;
		for (let i = 0; i < members.length - 1; i++) {
			const a = posMap.get(members[i])!;
			const b = posMap.get(members[i + 1])!;
			const x1 = a.x + a.width;
			const x2 = b.x;
			const ym = a.y + a.height / 2;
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
				laidOutEdges.push({
					edge: {
						...repEdge,
						id: `eq-chain-${members[i]}-${members[i + 1]}`,
						from: members[i],
						to: members[i + 1]
					},
					path: `M ${x1} ${ym - 2} L ${x2} ${ym - 2} M ${x1} ${ym + 2} L ${x2} ${ym + 2}`,
					labelX: (x1 + x2) / 2,
					labelY: ym - 8
				});
			}
		}
	}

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

		const srcCx = srcNode.x + srcNode.width / 2;
		const dstCx = dstNode.x + dstNode.width / 2;

		let x1 = srcCx;
		let y1 = srcNode.y + srcNode.height;
		let x2 = dstCx;
		let y2 = dstNode.y;
		let path: string;
		let labelX: number;
		let labelY: number;

		if (srcNode.rank === dstNode.rank) {
			x1 = srcCx < dstCx ? srcNode.x + srcNode.width : srcNode.x;
			x2 = srcCx < dstCx ? dstNode.x : dstNode.x + dstNode.width;
			y1 = srcNode.y + srcNode.height / 2;
			y2 = dstNode.y + dstNode.height / 2;
			const arc = -34;
			const mx = (x1 + x2) / 2;
			const my = y1 + arc;
			path = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;
			labelX = mx;
			labelY = y1 + arc * 0.55;
		} else if (srcNode.y > dstNode.y) {
			y1 = srcNode.y;
			y2 = dstNode.y + dstNode.height;
			const dy = Math.abs(y2 - y1) * 0.48;
			path = `M ${x1} ${y1} C ${x1} ${y1 - dy}, ${x2} ${y2 + dy}, ${x2} ${y2}`;
			labelX = (x1 + x2) / 2;
			labelY = (y1 + y2) / 2;
		} else {
			const dy = Math.max(24, Math.abs(y2 - y1) * 0.48);
			path = `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
			labelX = (x1 + x2) / 2;
			labelY = (y1 + y2) / 2;
		}

		laidOutEdges.push({ edge: e, path, labelX, labelY });
	}

	return {
		width: maxLayerWidth + padX * 2,
		height: padY * 2 + (normMaxRank + 1) * nodeHeight + normMaxRank * rankGap,
		nodes: positionedNodes,
		nodeMap: posMap,
		edges: laidOutEdges
	};
}
