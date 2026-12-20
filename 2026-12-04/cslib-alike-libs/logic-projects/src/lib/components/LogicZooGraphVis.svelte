<script lang="ts">
	import { onMount } from 'svelte';
	import { colord } from 'colord';
	import { Network } from 'vis-network';
	import { DataSet } from 'vis-data';
	import type { LogicZooPayload, RepoId } from '#lib/data/types';
	import { REPO_LABELS, REPO_ORDER } from '#lib/utils/links';
	import { createFuzzySearch, applyFilters, when } from '#lib/utils/search';

	interface Props {
		zooData: LogicZooPayload;
	}

	let { zooData }: Props = $props();

	let container: HTMLDivElement;
	let network: Network | null = null;

	// State
	let selectedCluster = $state<string>('all');
	let selectedRepo = $state<'all' | RepoId>('all');
	let showAudit = $state(false);
	let selectedNodeId = $state<string | null>(null);
	let search = $state('');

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

	/** Apply alpha (0-1) to a hex color, returning rgba string */
	function withAlpha(color: string, alpha: number): string {
		return colord(color).alpha(alpha).toRgbString();
	}

	/** Get a lighter/darker variant of a color */
	function shiftColor(color: string, amount: number): string {
		return colord(color).lighten(amount).toHex();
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

		const allEdges = showAudit ? [...zooData.edges, ...(zooData.auditEdges ?? [])] : zooData.edges;
		const visibleEdges = allEdges.filter(
			(e) => visibleNodeIds.has(e.from) && visibleNodeIds.has(e.to)
		);

		return { nodes: visibleNodes, edges: visibleEdges };
	});

	// Convert to vis-network format
	const visNodes = $derived.by(() => {
		return filteredData.nodes.map((node) => ({
			id: node.id,
			label: node.label,
			title: node.subtitle ?? node.label,
			color: {
				background: node.repos[0] ? REPO_COLORS[node.repos[0]] : '#3f3f46',
				border: '#818cf8',
				highlight: { background: '#1e1b4b', border: '#818cf8' }
			},
			font: { color: '#f4f4f5', size: 14, face: 'system-ui' },
			shape: 'box' as const,
			margin: { top: 10, right: 10, bottom: 10, left: 10 }
		}));
	});

	const visEdges = $derived.by(() => {
		return filteredData.edges.map((edge) => {
			const rejected = edge.status === 'rejected';
			return {
				id: edge.id,
				from: edge.from,
				to: edge.to,
				arrows: edge.type === 'eq' ? {} : { to: { enabled: true, scaleFactor: 0.5 } },
				color: {
					color: rejected ? '#991b1b' : edge.type === 'translation' ? '#0284c7' : '#64748b',
					highlight: rejected ? '#f87171' : '#a5b4fc'
				},
				dashes: rejected || edge.type === 'sub' || edge.type === 'translation',
				width: rejected ? 1 : 1.5,
				label: edge.label ?? '',
				font: { size: 10, color: '#94a3b8', align: 'middle' }
			};
		});
	});

	onMount(() => {
		const options = {
			layout: {
				hierarchical: {
					enabled: true,
					direction: 'UD',
					sortMethod: 'hubsize',
					levelSeparation: 150,
					nodeSpacing: 100,
					// Ensure isolated nodes are visible
					blocking: false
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
		const allEdges = showAudit ? [...zooData.edges, ...(zooData.auditEdges ?? [])] : zooData.edges;
		return allEdges.filter((e) => e.from === selectedNode.id || e.to === selectedNode.id);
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

			<!-- Audit mode -->
			<label class="inline-flex cursor-pointer items-center gap-1.5 text-xs text-red-400">
				<input type="checkbox" bind:checked={showAudit} class="accent-red-500" />
				Audit mode
			</label>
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
								<button
									type="button"
									onclick={() => (selectedNodeId = other.id)}
									class="block w-full rounded border border-zinc-800 bg-zinc-950 px-2 py-1 text-left text-xs hover:border-indigo-500/50"
								>
									<div class="flex items-center gap-1">
										<span class="text-zinc-500">
											{edge.from === selectedNode.id ? '→' : '←'}
										</span>
										<span class="text-zinc-200">{other.label}</span>
										{#if edge.status === 'rejected'}
											<span class="rounded bg-red-950 px-1 text-[10px] text-red-400">rejected</span>
										{/if}
									</div>
									{#if edge.evidence && edge.evidence.length > 0}
										<div class="mt-0.5 font-mono text-[10px] text-zinc-500">
											{edge.evidence[0].repo}/{edge.evidence[0].file}:{edge.evidence[0].line}
										</div>
									{/if}
								</button>
							{/if}
						{/each}
					</div>
				</div>
			</aside>
		{/if}
	</div>
</div>
