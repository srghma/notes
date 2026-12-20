<script lang="ts">
	import { onMount } from 'svelte';
	import { colord } from 'colord';
	import { Network } from 'vis-network';
	import { DataSet } from 'vis-data';
	import type { LogicZooPayload, RepoId, ScannedProjectsPayload, LinkMode } from '#lib/data/types';
	import { REPO_LABELS, REPO_ORDER, buildFileHref, handleLocalLinkClick } from '#lib/utils/links';
	import { createFuzzySearch, applyFilters, when } from '#lib/utils/search';

	interface Props {
		zooData: LogicZooPayload;
		treeData: ScannedProjectsPayload;
		linkMode: LinkMode;
	}

	let { zooData, treeData, linkMode }: Props = $props();

	let container: HTMLDivElement;
	let network: Network | null = null;

	// State
	let selectedCluster = $state<string>('all');
	let selectedRepo = $state<'all' | RepoId>('all');
	let selectedNodeId = $state<string | null>(null);
	let search = $state('');
	let showLeanVerified = $state(true);
	let showPartial = $state(true);
	let showLiteratureOnly = $state(true);
	let showUnverified = $state(true);
	let layoutDirection = $state<'UD' | 'DU'>('UD');

	const REPO_COLORS: Record<RepoId, string> = {
		Foundation: '#1e3a8a',
		'Foundation-pre-855': '#312e81',
		cslib: '#065f46',
		'cslib-frontier': '#0f766e',
		CSwL: '#78350f',
		'unity-of-logic': '#701a75',
		manyvalued: '#831843',
		alc: '#4c1d95'
	};

	/** Visual style for each edge type */
	function edgeStyle(type: string): {
		color: string;
		highlight: string;
		dashed: boolean;
		width: number;
	} {
		switch (type) {
			case 'eq':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 2 };
			case 'sub':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: true, width: 1.5 };
			case 'ssub':
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 1.5 };
			case 'translation':
				return { color: '#0284c7', highlight: '#7dd3fc', dashed: true, width: 1.5 };
			case 'glivenko-translation':
				return { color: '#0369a1', highlight: '#bae6fd', dashed: true, width: 2 };
			case 'conservative-extension':
				return { color: '#059669', highlight: '#6ee7b7', dashed: true, width: 1.5 };
			case 'axiomatic-extension':
				return { color: '#047857', highlight: '#a7f3d0', dashed: true, width: 1.5 };
			case 'interpretation':
				return { color: '#7c3aed', highlight: '#c4b5fd', dashed: true, width: 1.5 };
			case 'formulated-in':
				return { color: '#0891b2', highlight: '#67e8f9', dashed: true, width: 1.5 };
			case 'specialization':
				return { color: '#ea580c', highlight: '#fdba74', dashed: true, width: 1.5 };
			case 'fragment-of':
				return { color: '#db2777', highlight: '#f9a8d4', dashed: true, width: 1.5 };
			case 'proof-calculus-for':
				return { color: '#65a30d', highlight: '#bef264', dashed: true, width: 1.5 };
			case 'p-simulates':
				return { color: '#dc2626', highlight: '#fca5a5', dashed: false, width: 2 };
			case 'separates':
				return { color: '#dc2626', highlight: '#fca5a5', dashed: true, width: 2 };
			case 'provability-logic-of':
				return { color: '#9333ea', highlight: '#d8b4fe', dashed: true, width: 2 };
			case 'assertion-language':
				return { color: '#0d9488', highlight: '#5eead4', dashed: true, width: 1.5 };
			case 'algebraic-classification':
				return { color: '#be185d', highlight: '#fbcfe8', dashed: true, width: 1.5 };
			case 'uses-predicates-over':
				return { color: '#4d7c0f', highlight: '#d9f99d', dashed: true, width: 1.5 };
			default:
				return { color: '#64748b', highlight: '#a5b4fc', dashed: false, width: 1.5 };
		}
	}

	/** Apply alpha (0-1) to a hex color, returning rgba string */
	function withAlpha(color: string, alpha: number): string {
		return colord(color).alpha(alpha).toRgbString();
	}

	const CLUSTERS = [
		{ id: 'all', label: 'All' },
		{ id: 'arithmetic', label: 'Arithmetic' },
		{ id: 'propositional-linear', label: 'Propositional/Linear' },
		{ id: 'fol-sol-hol', label: 'FOL/SOL' },
		{ id: 'modal-provability', label: 'Modal/Provability' },
		{ id: 'temporal-manyvalued', label: 'Temporal/Many-valued' }
	];

	// Build fuzzy search
	const fuzzySearch = $derived(
		createFuzzySearch({
			items: zooData.nodes,
			keys: [
				{ name: 'label', weight: 3 },
				{ name: 'subtitle', weight: 2 },
				{ name: 'id', weight: 1 }
			],
			threshold: 0.3
		})
	);

	// Filter nodes and edges based on state
	const filteredData = $derived.by(() => {
		const matchedIds = fuzzySearch.searchIds(search);
		const candidateNodes = zooData.nodes.filter((n) => matchedIds.has(n.id));

		const visibleNodes = applyFilters(
			candidateNodes,
			when(selectedCluster !== 'all', (n) => n.cluster === selectedCluster),
			when(selectedRepo !== 'all', (n) => n.repos.includes(selectedRepo as RepoId))
		);
		const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));

		const visibleEdges = zooData.edges.filter(
			(e) =>
				visibleNodeIds.has(e.from) &&
				visibleNodeIds.has(e.to) &&
				(e.status === 'lean-verified' ? showLeanVerified : true) &&
				(e.status === 'partial' ? showPartial : true) &&
				(e.status === 'literature-only' ? showLiteratureOnly : true) &&
				(e.status === 'unverified' ? showUnverified : true)
		);

		return { nodes: visibleNodes, edges: visibleEdges };
	});

	// Custom layout: compute ranks from strength edges only (sub/ssub), eq on same rank
	// Translations and other edge types do NOT affect rank. Isolated nodes get a separate lane.
	const layoutPositions = $derived.by(() => {
		const nodes = filteredData.nodes;
		const edges = filteredData.edges;
		const nodeIds = new Set(nodes.map((n) => n.id));

		// Build union-find for eq classes (nodes connected by eq are on same rank)
		const parent = new Map<string, string>();
		for (const n of nodes) parent.set(n.id, n.id);
		function find(x: string): string {
			let root = x;
			while (parent.get(root) !== root) root = parent.get(root)!;
			while (parent.get(x) !== root) {
				const next = parent.get(x)!;
				parent.set(x, root);
				x = next;
			}
			return root;
		}
		function union(a: string, b: string) {
			const ra = find(a);
			const rb = find(b);
			if (ra !== rb) parent.set(ra, rb);
		}

		// Union eq edges
		for (const e of edges) {
			if (e.type === 'eq' && nodeIds.has(e.from) && nodeIds.has(e.to)) {
				union(e.from, e.to);
			}
		}

		// Build strength graph between eq-classes (sub = weaker→stronger, ssub = strict)
		// Rank: stronger logics have higher rank (weaker at bottom in UD mode)
		const classNodes = new Map<string, string[]>();
		for (const n of nodes) {
			const root = find(n.id);
			if (!classNodes.has(root)) classNodes.set(root, []);
			classNodes.get(root)!.push(n.id);
		}

		// Build edges between classes
		const classAdj = new Map<string, Set<string>>();
		const classInDegree = new Map<string, number>();
		for (const root of classNodes.keys()) {
			classAdj.set(root, new Set());
			classInDegree.set(root, 0);
		}
		for (const e of edges) {
			if ((e.type === 'sub' || e.type === 'ssub') && nodeIds.has(e.from) && nodeIds.has(e.to)) {
				const fromRoot = find(e.from);
				const toRoot = find(e.to);
				if (fromRoot !== toRoot && !classAdj.get(fromRoot)!.has(toRoot)) {
					classAdj.get(fromRoot)!.add(toRoot);
					classInDegree.set(toRoot, (classInDegree.get(toRoot) || 0) + 1);
				}
			}
		}

		// Topological sort to compute ranks (longest path from sources)
		// Sources (in-degree 0) = weakest logics, get rank 0
		const rank = new Map<string, number>();
		const queue: string[] = [];
		for (const [root, deg] of classInDegree) {
			if (deg === 0) {
				rank.set(root, 0);
				queue.push(root);
			}
		}
		while (queue.length > 0) {
			const curr = queue.shift()!;
			const currRank = rank.get(curr)!;
			for (const next of classAdj.get(curr)!) {
				rank.set(next, Math.max(rank.get(next) || 0, currRank + 1));
				classInDegree.set(next, classInDegree.get(next)! - 1);
				if (classInDegree.get(next) === 0) queue.push(next);
			}
		}
		// Any remaining classes (cycles) get rank 0
		for (const root of classNodes.keys()) {
			if (!rank.has(root)) rank.set(root, 0);
		}

		// Group nodes by rank
		const rankGroups = new Map<number, string[]>();
		const isolated: string[] = [];
		const connectedClassRoots = new Set<string>();
		for (const e of edges) {
			if ((e.type === 'sub' || e.type === 'ssub') && nodeIds.has(e.from) && nodeIds.has(e.to)) {
				connectedClassRoots.add(find(e.from));
				connectedClassRoots.add(find(e.to));
			}
		}

		for (const n of nodes) {
			const root = find(n.id);
			const r = rank.get(root)!;
			if (!rankGroups.has(r)) rankGroups.set(r, []);
			rankGroups.get(r)!.push(n.id);
			// Check if this class has any strength edges
			if (
				!connectedClassRoots.has(root) &&
				classAdj.get(root)!.size === 0 &&
				classInDegree.get(root) === 0
			) {
				// Truly isolated (no strength edges at all)
				const idx = isolated.indexOf(n.id);
				if (idx === -1) isolated.push(n.id);
			}
		}

		// Compute positions
		const LEVEL_SEP = 180;
		const NODE_SEP = 120;
		const positions = new Map<string, { x: number; y: number }>();

		const sortedRanks = [...rankGroups.keys()].sort((a, b) => a - b);
		const maxRank = sortedRanks.length > 0 ? Math.max(...sortedRanks) : 0;
		for (const r of sortedRanks) {
			const group = rankGroups.get(r)!;
			// Check if this rank is the isolated lane
			const isIsolatedRank = group.every((id) => isolated.includes(id));
			// In UD mode: rank 0 (weakest) at top → y = (maxRank - r) * LEVEL_SEP
			// In DU mode: rank 0 (weakest) at bottom → y = r * LEVEL_SEP
			// We compute base positions for UD, then flip for DU in visNodes
			const y = isIsolatedRank ? -(sortedRanks.length + 1) * LEVEL_SEP : (maxRank - r) * LEVEL_SEP;
			group.forEach((id, i) => {
				positions.set(id, { x: i * NODE_SEP, y });
			});
		}

		return positions;
	});

	// Convert to vis-network format
	const visNodes = $derived.by(() => {
		return filteredData.nodes.map((node) => {
			// Framework/tool/pedagogical nodes get a distinct visual style
			const isMeta =
				node.kind === 'framework' || node.kind === 'tool' || node.kind === 'pedagogical';
			const pos = layoutPositions.get(node.id) || { x: 0, y: 0 };
			// Base positions are for UD (rank 0/weakest at top). Flip for DU.
			const y = layoutDirection === 'DU' ? -pos.y : pos.y;
			return {
				id: node.id,
				label: node.label,
				title: node.subtitle,
				x: pos.x,
				y,
				color: {
					background: node.repos[0] ? REPO_COLORS[node.repos[0]] : '#3f3f46',
					border: isMeta ? '#52525b' : '#818cf8',
					highlight: {
						background: '#1e1b4b',
						border: isMeta ? '#71717a' : '#818cf8'
					}
				},
				font: { color: isMeta ? '#a1a1aa' : '#f4f4f5', size: 14, face: 'system-ui' },
				shape: 'box' as const,
				margin: { top: 10, right: 10, bottom: 10, left: 10 }
			};
		});
	});

	const visEdges = $derived.by(() => {
		return filteredData.edges.map((edge) => {
			const known = edge.status === 'literature-only';
			const unverified = edge.status === 'unverified';
			// Distinct visual style per edge type
			const style = edgeStyle(edge.type);
			return {
				id: edge.id,
				from: edge.from,
				to: edge.to,
				arrows: edge.type === 'eq' ? {} : { to: { enabled: true, scaleFactor: 0.5 } },
				color: {
					color: unverified ? '#6b7280' : known ? '#b45309' : style.color,
					highlight: unverified ? '#9ca3af' : known ? '#fbbf24' : style.highlight
				},
				dashes: unverified || known || style.dashed,
				width: unverified ? 1 : known ? 1.5 : style.width,
				label: edge.label,
				font: { size: 10, color: '#94a3b8', align: 'middle' }
			};
		});
	});

	onMount(() => {
		const options = {
			layout: {
				hierarchical: {
					enabled: false
				}
			},
			physics: {
				enabled: false
			},
			interaction: {
				hover: true,
				dragNodes: true,
				dragView: true,
				zoomView: true
			},
			nodes: {
				borderWidth: 2,
				shapeProperties: { borderRadius: 6 }
			},
			edges: {
				smooth: false
			}
		} as const;

		const data = {
			nodes: new DataSet(visNodes),
			edges: new DataSet(visEdges)
		};

		network = new Network(container, data, options);

		network.on('click', (params: { nodes: string[] }) => {
			if (params.nodes.length > 0) {
				selectedNodeId = params.nodes[0];
			} else {
				selectedNodeId = null;
			}
		});

		return () => {
			network?.destroy();
		};
	});

	// Update network data when filters change
	$effect(() => {
		if (!network) return;
		const nodesData = new DataSet(visNodes);
		const edgesData = new DataSet(visEdges);
		network.setData({ nodes: nodesData, edges: edgesData });
		if (selectedNodeId) {
			network.selectNodes([selectedNodeId]);
		}
	});

	const selectedNode = $derived(
		selectedNodeId ? zooData.nodes.find((n) => n.id === selectedNodeId) : null
	);

	const selectedNodeEdges = $derived.by(() => {
		if (!selectedNode) return [];
		return zooData.edges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id);
	});
</script>

<div class="space-y-4">
	<!-- Controls -->
	<div class="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
		<div class="flex flex-wrap items-center gap-3">
			<!-- Cluster filter -->
			<div class="flex flex-wrap gap-1">
				{#each CLUSTERS as cluster (cluster.id)}
					<button
						type="button"
						onclick={() => (selectedCluster = cluster.id)}
						class="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {selectedCluster ===
						cluster.id
							? 'bg-indigo-600 text-white'
							: 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800'}"
					>
						{cluster.label}
					</button>
				{/each}
			</div>

			<!-- Repo filter -->
			<select
				bind:value={selectedRepo}
				class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200"
			>
				<option value="all">All Repos</option>
				{#each REPO_ORDER as r (r)}
					<option value={r}>{REPO_LABELS[r]}</option>
				{/each}
			</select>

			<!-- Search -->
			<input
				type="text"
				bind:value={search}
				placeholder="Search..."
				class="w-40 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-100"
			/>

			<!-- Edge status toggles -->
			<div class="flex gap-2 text-[10px]">
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showLeanVerified} class="accent-indigo-500" />
					<span class="text-zinc-300">verified</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showPartial} class="accent-sky-500" />
					<span class="text-sky-400">partial</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showLiteratureOnly} class="accent-amber-500" />
					<span class="text-amber-400">literature</span>
				</label>
				<label class="flex cursor-pointer items-center gap-1">
					<input type="checkbox" bind:checked={showUnverified} class="accent-zinc-500" />
					<span class="text-zinc-400">unverified</span>
				</label>
			</div>

			<!-- Layout direction toggle -->
			<button
				type="button"
				onclick={() => (layoutDirection = layoutDirection === 'UD' ? 'DU' : 'UD')}
				class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-[10px] text-zinc-300 hover:border-zinc-700"
			>
				{layoutDirection === 'UD' ? '▼ Weaker at top' : '▲ Stronger at top'}
			</button>
		</div>

		<div class="mt-2 text-[11px] text-zinc-500">
			{filteredData.nodes.length} nodes · {filteredData.edges.length} edges
		</div>
	</div>

	<!-- Graph + Inspector -->
	<div class="grid gap-4 {selectedNode ? 'lg:grid-cols-[1fr_320px]' : ''}">
		<div
			bind:this={container}
			class="h-[70vh] min-h-[500px] rounded-xl border border-zinc-800 bg-zinc-950"
		></div>

		{#if selectedNode}
			<aside class="rounded-xl border border-zinc-800 bg-zinc-900/70 p-4">
				<div class="flex items-start justify-between">
					<div>
						<h3 class="text-base font-bold text-indigo-300">{selectedNode.label}</h3>
						{#if selectedNode.subtitle}
							<p class="mt-0.5 text-xs text-zinc-400">{selectedNode.subtitle}</p>
						{/if}
					</div>
					<button
						type="button"
						onclick={() => (selectedNodeId = null)}
						class="rounded p-1 text-zinc-400 hover:bg-zinc-800"
					>
						✕
					</button>
				</div>

				<!-- Repos -->
				<div class="mt-3">
					<div class="text-[11px] font-semibold text-zinc-400 uppercase">Repositories</div>
					<div class="mt-1 flex flex-wrap gap-1">
						{#each selectedNode.repos as r (r)}
							<span
								class="rounded px-2 py-0.5 text-[11px]"
								style="background: {withAlpha(REPO_COLORS[r], 0.27)}; color: #e4e4e7"
							>
								{REPO_LABELS[r]}
							</span>
						{/each}
					</div>
				</div>

				<!-- Relations -->
				<div class="mt-3">
					<div class="text-[11px] font-semibold text-zinc-400 uppercase">
						Relations ({selectedNodeEdges.length})
					</div>
					<div class="mt-1 space-y-1">
						{#each selectedNodeEdges as edge (edge.id)}
							{@const otherId = edge.from === selectedNode.id ? edge.to : edge.from}
							{@const other = zooData.nodes.find((n) => n.id === otherId)}
							{#if other}
								{@const ev = edge.evidence[0]}
								{@const evRepo = ev ? treeData.repos[ev.repo] : undefined}
								<div class="rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs">
									<button
										type="button"
										onclick={() => (selectedNodeId = other.id)}
										class="flex items-center gap-1 text-left hover:text-indigo-400"
									>
										<span class="text-zinc-500">
											{edge.from === selectedNode.id ? '→' : '←'}
										</span>
										<span class="text-zinc-200">{other.label}</span>
										{#if edge.status === 'literature-only'}
											<span class="rounded bg-amber-950 px-1 text-[10px] text-amber-400">
												literature
											</span>
										{:else if edge.status === 'partial'}
											<span class="rounded bg-indigo-950 px-1 text-[10px] text-indigo-400">
												partial
											</span>
										{:else if edge.status === 'unverified'}
											<span class="rounded bg-zinc-800 px-1 text-[10px] text-zinc-400">
												unverified
											</span>
										{/if}
										{#if edge.strictStatus}
											<span class="rounded bg-purple-950 px-1 text-[10px] text-purple-300">
												strict: {edge.strictStatus === 'literature-only'
													? 'literature'
													: edge.strictStatus}
											</span>
										{/if}
									</button>
									{#if ev}
										<a
											href={buildFileHref(evRepo, ev.file, ev.line, linkMode)}
											onclick={(e) => handleLocalLinkClick(e, linkMode)}
											class="mt-0.5 block font-mono text-[10px] text-zinc-500 hover:text-indigo-400 hover:underline"
										>
											{ev.repo}/{ev.file}:{ev.line}
										</a>
									{/if}
									{#if edge.reference}
										<div class="mt-0.5 text-[10px] text-amber-500/70">
											{edge.reference}
										</div>
									{/if}
									{#if edge.strictCitation}
										<div class="mt-0.5 text-[10px] text-purple-400/80">
											strict: {edge.strictCitation.author}, {edge.strictCitation.work} ({edge
												.strictCitation.year})
										</div>
									{/if}
								</div>
							{/if}
						{/each}
					</div>
				</div>
			</aside>
		{/if}
	</div>
</div>
