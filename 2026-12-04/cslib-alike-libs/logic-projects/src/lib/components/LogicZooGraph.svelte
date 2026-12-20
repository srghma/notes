<script lang="ts">
	import {
		ZoomIn,
		ZoomOut,
		Maximize2,
		Search,
		ArrowUpDown,
		GitCompareArrows,
		ExternalLink,
		Info,
		X
	} from '@lucide/svelte';
	import { SvelteMap, SvelteSet } from 'svelte/reactivity';
	import type {
		LogicFamilyInfo,
		LogicZooEdge,
		LogicZooNode,
		LogicZooPayload,
		RepoId,
		ZooCluster,
		ZooEdgeType
	} from '#lib/data/types';
	import { REPO_LABELS, REPO_ORDER } from '#lib/utils/links';
	import { computeZooLayout } from '#lib/utils/zoo-layout';

	interface Props {
		zooData: LogicZooPayload;
		logics: LogicFamilyInfo[];
		onSelectLogic: (logic: LogicFamilyInfo, focusRepo?: RepoId) => void;
	}

	let { zooData, logics, onSelectLogic }: Props = $props();

	const REPO_COLORS: Record<RepoId, { short: string; bg: string; text: string; dot: string }> = {
		Foundation: { short: 'F', bg: '#1e3a8a', text: '#bfdbfe', dot: '#60a5fa' },
		'Foundation-pre-855': { short: 'F855', bg: '#312e81', text: '#c7d2fe', dot: '#818cf8' },
		cslib: { short: 'cslib', bg: '#065f46', text: '#a7f3d0', dot: '#34d399' },
		'cslib-frontier': { short: 'cf', bg: '#0f766e', text: '#99f6e4', dot: '#2dd4bf' },
		CSwL: { short: 'CSwL', bg: '#78350f', text: '#fde68a', dot: '#fbbf24' },
		'unity-of-logic': { short: 'UoL', bg: '#701a75', text: '#f5d0fe', dot: '#e879f9' },
		manyvalued: { short: 'mv', bg: '#831843', text: '#fbcfe8', dot: '#f472b6' },
		alc: { short: 'alc', bg: '#4c1d95', text: '#ddd6fe', dot: '#a78bfa' }
	};

	const CLUSTER_TABS: { id: 'all' | ZooCluster; label: string }[] = [
		{ id: 'all', label: 'All Logics' },
		{ id: 'arithmetic', label: 'Arithmetic Zoo (Foundation)' },
		{ id: 'propositional-linear', label: 'Propositional & Linear' },
		{ id: 'fol-sol-hol', label: 'FOL / SOL / HOL' },
		{ id: 'modal-provability', label: 'Modal & Provability' },
		{ id: 'temporal-manyvalued', label: 'Temporal & Many-Valued' }
	];

	let selectedCluster = $state<'all' | ZooCluster>('all');
	let selectedRepo = $state<'all' | RepoId>('all');
	let onlySelectedRepo = $state(false);
	let showTranslations = $state(true);
	let showEdgeLabels = $state(false);
	let showAudit = $state(false);
	let strongerTop = $state(true);
	let search = $state('');
	let selectedNodeId = $state<string | null>(null);
	let hoveredNodeId = $state<string | null>(null);
	let zoom = $state(0.85);
	let panX = $state(24);
	let panY = $state(24);
	let isPanning = $state(false);
	let panStart = $state({ x: 0, y: 0, origX: 0, origY: 0 });

	const logicInfoById = $derived(new SvelteMap(logics.map((l) => [l.id, l])));

	const clusterCounts = $derived.by(() => {
		const counts = new SvelteMap<string, number>();
		counts.set('all', zooData.nodes.length);
		for (const node of zooData.nodes) {
			counts.set(node.cluster, (counts.get(node.cluster) ?? 0) + 1);
		}
		return counts;
	});

	const visibleNodes = $derived.by(() => {
		return zooData.nodes.filter((node) => {
			if (selectedCluster !== 'all' && node.cluster !== selectedCluster) return false;
			if (onlySelectedRepo && selectedRepo !== 'all' && !node.repos.includes(selectedRepo)) {
				return false;
			}
			return true;
		});
	});

	const visibleNodeSet = $derived(new SvelteSet(visibleNodes.map((n) => n.id)));

	const visibleEdges = $derived.by(() => {
		const allEdges = showAudit ? [...zooData.edges, ...(zooData.auditEdges ?? [])] : zooData.edges;
		return allEdges.filter((edge) => {
			if (!showTranslations && edge.type === 'translation') return false;
			return visibleNodeSet.has(edge.from) && visibleNodeSet.has(edge.to);
		});
	});

	const layout = $derived(computeZooLayout(visibleNodes, visibleEdges, strongerTop));

	const activeNodeId = $derived(hoveredNodeId ?? selectedNodeId);

	const activeNeighbors = $derived.by(() => {
		const set = new SvelteSet<string>();
		if (!activeNodeId) return set;
		set.add(activeNodeId);
		for (const e of visibleEdges) {
			if (e.from === activeNodeId) set.add(e.to);
			if (e.to === activeNodeId) set.add(e.from);
		}
		return set;
	});

	const searchMatches = $derived.by(() => {
		const q = search.trim().toLowerCase();
		if (!q) return new SvelteSet<string>();
		return new SvelteSet(
			visibleNodes
				.filter(
					(n) =>
						n.label.toLowerCase().includes(q) ||
						(n.subtitle?.toLowerCase().includes(q) ?? false) ||
						(n.rawKey?.toLowerCase().includes(q) ?? false) ||
						n.repos.some((r) => r.toLowerCase().includes(q))
				)
				.map((n) => n.id)
		);
	});

	const selectedNode = $derived(
		selectedNodeId ? (visibleNodes.find((n) => n.id === selectedNodeId) ?? null) : null
	);

	const selectedNodeRelations = $derived.by(() => {
		if (!selectedNode) return { stronger: [], weaker: [], equiv: [], translations: [] };
		const nodeLookup = new SvelteMap(zooData.nodes.map((n) => [n.id, n]));
		const stronger: { edge: LogicZooEdge; other: LogicZooNode }[] = [];
		const weaker: { edge: LogicZooEdge; other: LogicZooNode }[] = [];
		const equiv: { edge: LogicZooEdge; other: LogicZooNode }[] = [];
		const translations: { edge: LogicZooEdge; other: LogicZooNode; dir: 'out' | 'in' }[] = [];

		const allEdges = showAudit ? [...zooData.edges, ...(zooData.auditEdges ?? [])] : zooData.edges;
		for (const e of allEdges) {
			if (e.from !== selectedNode.id && e.to !== selectedNode.id) continue;
			const otherId = e.from === selectedNode.id ? e.to : e.from;
			const other = nodeLookup.get(otherId);
			if (!other) continue;
			if (e.type === 'eq') {
				equiv.push({ edge: e, other });
			} else if (e.type === 'translation') {
				translations.push({
					edge: e,
					other,
					dir: e.from === selectedNode.id ? 'out' : 'in'
				});
			} else if (e.from === selectedNode.id) {
				stronger.push({ edge: e, other });
			} else {
				weaker.push({ edge: e, other });
			}
		}
		return { stronger, weaker, equiv, translations };
	});

	function edgeStroke(type: ZooEdgeType, highlighted: boolean, status?: string): string {
		if (status === 'rejected') return highlighted ? '#f87171' : '#991b1b';
		if (type === 'translation') return highlighted ? '#38bdf8' : '#0284c7';
		if (type === 'eq') return highlighted ? '#f59e0b' : '#d97706';
		if (type === 'sub') return highlighted ? '#cbd5e1' : '#64748b';
		return highlighted ? '#a5b4fc' : '#94a3b8';
	}

	function isNodeDimmed(node: LogicZooNode): boolean {
		if (activeNodeId && !activeNeighbors.has(node.id)) return true;
		if (selectedRepo !== 'all' && !onlySelectedRepo && !node.repos.includes(selectedRepo))
			return true;
		if (searchMatches.size > 0 && !searchMatches.has(node.id)) return true;
		return false;
	}

	function isEdgeHighlighted(edge: LogicZooEdge): boolean {
		if (!activeNodeId) return false;
		return edge.from === activeNodeId || edge.to === activeNodeId;
	}

	function isEdgeDimmed(edge: LogicZooEdge): boolean {
		if (activeNodeId) return !isEdgeHighlighted(edge);
		return false;
	}

	function resetView() {
		zoom = selectedCluster === 'all' ? 0.68 : 0.95;
		panX = 20;
		panY = 20;
	}

	function handleWheel(event: WheelEvent) {
		if (!event.ctrlKey && !event.metaKey) return;
		event.preventDefault();
		const factor = event.deltaY < 0 ? 1.1 : 0.9;
		zoom = Math.min(2.2, Math.max(0.3, Number((zoom * factor).toFixed(2))));
	}

	function handlePointerDown(event: PointerEvent) {
		const target = event.target;
		if (target instanceof Element && target.closest('[data-node-id]')) return;
		isPanning = true;
		panStart = { x: event.clientX, y: event.clientY, origX: panX, origY: panY };
	}

	function handlePointerMove(event: PointerEvent) {
		if (!isPanning) return;
		panX = panStart.origX + (event.clientX - panStart.x);
		panY = panStart.origY + (event.clientY - panStart.y);
	}

	function handlePointerUp() {
		isPanning = false;
	}
</script>

<div class="space-y-4">
	<!-- Top Controls -->
	<div class="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
		<div class="flex flex-wrap items-center justify-between gap-3">
			<div class="flex flex-wrap items-center gap-1.5">
				{#each CLUSTER_TABS as tab (tab.id)}
					<button
						type="button"
						onclick={() => {
							selectedCluster = tab.id;
							selectedNodeId = null;
							resetView();
						}}
						class="rounded-lg px-2.5 py-1 text-xs font-medium transition-colors {selectedCluster ===
						tab.id
							? 'bg-indigo-600 text-white'
							: 'bg-zinc-950 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200'}"
					>
						{tab.label} ({clusterCounts.get(tab.id) ?? 0})
					</button>
				{/each}
			</div>

			<div class="flex flex-wrap items-center gap-2">
				<div class="relative">
					<Search
						class="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
					/>
					<input
						type="text"
						bind:value={search}
						placeholder="Find logic (GL, IΣ₁, ILL...)"
						class="w-52 rounded-lg border border-zinc-800 bg-zinc-950 py-1 pr-3 pl-8 text-xs text-zinc-100 placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
					/>
				</div>

				<select
					bind:value={selectedRepo}
					aria-label="Filter or highlight repository"
					class="rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none"
				>
					<option value="all">All Libraries (8 repos)</option>
					{#each REPO_ORDER as r (r)}
						<option value={r}>{REPO_LABELS[r]}</option>
					{/each}
				</select>

				{#if selectedRepo !== 'all'}
					<label class="inline-flex cursor-pointer items-center gap-1.5 text-xs text-zinc-300">
						<input type="checkbox" bind:checked={onlySelectedRepo} class="accent-indigo-500" />
						Isolate library
					</label>
				{/if}
			</div>
		</div>

		<div
			class="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-3 text-xs"
		>
			<div class="flex flex-wrap items-center gap-3 text-zinc-400">
				<label class="inline-flex cursor-pointer items-center gap-1.5">
					<input type="checkbox" bind:checked={showTranslations} class="accent-sky-500" />
					<span>Show translations (↝)</span>
				</label>
				<label class="inline-flex cursor-pointer items-center gap-1.5">
					<input type="checkbox" bind:checked={showEdgeLabels} class="accent-indigo-500" />
					<span>Show edge labels</span>
				</label>
				<label class="inline-flex cursor-pointer items-center gap-1.5">
					<input type="checkbox" bind:checked={showAudit} class="accent-red-500" />
					<span class="text-red-400">Audit mode (rejected)</span>
				</label>
				<button
					type="button"
					onclick={() => (strongerTop = !strongerTop)}
					class="inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-950 px-2 py-0.5 text-zinc-300 hover:bg-zinc-800"
				>
					<ArrowUpDown class="h-3 w-3" />
					{strongerTop ? 'Stronger at top (Zoo convention)' : 'Weaker at top'}
				</button>
			</div>

			<div class="flex flex-wrap items-center gap-3 text-[11px] text-zinc-400">
				<span class="inline-flex items-center gap-1.5">
					<span class="inline-block h-0.5 w-4 bg-slate-400"></span> ⪱ strictly weaker
				</span>
				<span class="inline-flex items-center gap-1.5">
					<span class="inline-block h-0.5 w-4 border-t border-dashed border-slate-400"></span> ⪯ weaker/eq
				</span>
				<span class="inline-flex items-center gap-1.5">
					<span class="inline-block h-1 w-4 border-y border-amber-500"></span> ≊ equivalent
				</span>
				<span class="inline-flex items-center gap-1.5">
					<span class="inline-block h-0.5 w-4 border-t border-dotted border-sky-400"></span> ↝ translation
				</span>
				<span class="text-zinc-500">
					· {visibleNodes.length} nodes · {visibleEdges.length} edges
				</span>
			</div>
		</div>

		<!-- Library Color Legend -->
		<div class="mt-2.5 flex flex-wrap items-center gap-2 text-[11px]">
			<span class="text-zinc-500">Libraries:</span>
			{#each REPO_ORDER as r (r)}
				<button
					type="button"
					onclick={() => (selectedRepo = selectedRepo === r ? 'all' : r)}
					class="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 transition-opacity {selectedRepo ===
						'all' || selectedRepo === r
						? 'opacity-100'
						: 'opacity-45'}"
					style="border-color: {REPO_COLORS[r].dot}55; background: {REPO_COLORS[r]
						.bg}44; color: {REPO_COLORS[r].text}"
				>
					<span class="h-2 w-2 rounded-full" style="background: {REPO_COLORS[r].dot}"></span>
					<span class="font-mono font-semibold">{REPO_COLORS[r].short}</span>
					<span class="text-zinc-400">{REPO_LABELS[r]}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- Main Canvas + Inspector -->
	<div class="grid gap-4 {selectedNode ? 'lg:grid-cols-[1fr_360px]' : ''}">
		<div
			class="relative h-[74vh] min-h-[540px] overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 select-none"
			role="region"
			aria-label="Logic strength and translation zoo graph"
			onwheel={handleWheel}
			onpointerdown={handlePointerDown}
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointerleave={handlePointerUp}
		>
			<!-- Zoom controls -->
			<div
				class="absolute top-3 right-3 z-10 flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900/90 p-1 text-xs backdrop-blur"
			>
				<button
					type="button"
					onclick={() => (zoom = Math.max(0.3, Number((zoom - 0.12).toFixed(2))))}
					class="rounded p-1.5 text-zinc-300 hover:bg-zinc-800"
					title="Zoom out"
				>
					<ZoomOut class="h-3.5 w-3.5" />
				</button>
				<span class="w-12 text-center font-mono text-[11px] text-zinc-400">
					{Math.round(zoom * 100)}%
				</span>
				<button
					type="button"
					onclick={() => (zoom = Math.min(2.2, Number((zoom + 0.12).toFixed(2))))}
					class="rounded p-1.5 text-zinc-300 hover:bg-zinc-800"
					title="Zoom in"
				>
					<ZoomIn class="h-3.5 w-3.5" />
				</button>
				<button
					type="button"
					onclick={resetView}
					class="rounded p-1.5 text-zinc-300 hover:bg-zinc-800"
					title="Reset view"
				>
					<Maximize2 class="h-3.5 w-3.5" />
				</button>
			</div>

			<div
				class="pointer-events-none absolute bottom-3 left-3 z-10 rounded-md border border-zinc-800/80 bg-zinc-900/80 px-2.5 py-1 text-[11px] text-zinc-400"
			>
				Drag canvas to pan · Ctrl+Wheel to zoom · Click any node to inspect relations & libraries
			</div>

			<div
				class="h-full w-full cursor-grab active:cursor-grabbing"
				style="transform: translate({panX}px, {panY}px) scale({zoom}); transform-origin: 0 0;"
			>
				<svg width={layout.width} height={layout.height} class="overflow-visible">
					<defs>
						<marker
							id="arrow-ssub"
							viewBox="0 0 10 10"
							refX="9"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8" />
						</marker>
						<marker
							id="arrow-sub"
							viewBox="0 0 10 10"
							refX="9"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b" />
						</marker>
						<marker
							id="arrow-trans"
							viewBox="0 0 10 10"
							refX="9"
							refY="5"
							markerWidth="6"
							markerHeight="6"
							orient="auto-start-reverse"
						>
							<path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284c7" />
						</marker>
						<marker
							id="arrow-hi"
							viewBox="0 0 10 10"
							refX="9"
							refY="5"
							markerWidth="7"
							markerHeight="7"
							orient="auto-start-reverse"
						>
							<path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#a5b4fc" />
						</marker>
					</defs>

					<!-- Edges -->
					{#each layout.edges as item (item.edge.id)}
						{@const hi = isEdgeHighlighted(item.edge)}
						{@const dim = isEdgeDimmed(item.edge)}
						{@const rejected = item.edge.status === 'rejected'}
						<g opacity={dim ? 0.14 : hi ? 1 : rejected ? 0.4 : 0.72}>
							<path
								d={item.path}
								fill="none"
								stroke={edgeStroke(item.edge.type, hi, item.edge.status)}
								stroke-width={hi ? 2.2 : 1.4}
								stroke-dasharray={rejected
									? '3 3'
									: item.edge.type === 'sub'
										? '5 4'
										: item.edge.type === 'translation'
											? '2 4'
											: undefined}
								marker-end={item.edge.type === 'eq'
									? undefined
									: hi
										? 'url(#arrow-hi)'
										: item.edge.type === 'translation'
											? 'url(#arrow-trans)'
											: item.edge.type === 'sub'
												? 'url(#arrow-sub)'
												: 'url(#arrow-ssub)'}
							/>
							{#if item.edge.label && (hi || showEdgeLabels)}
								<g transform="translate({item.labelX}, {item.labelY})">
									<rect
										x={-(item.edge.label.length * 3.2 + 6)}
										y="-9"
										width={item.edge.label.length * 6.4 + 12}
										height="16"
										rx="4"
										fill="#09090b"
										stroke={edgeStroke(item.edge.type, hi)}
										stroke-width="0.8"
									/>
									<text
										text-anchor="middle"
										dy="2"
										fill="#bae6fd"
										font-size="9.5"
										font-family="ui-monospace, monospace"
									>
										{item.edge.label}
									</text>
								</g>
							{/if}
						</g>
					{/each}

					<!-- Nodes -->
					{#each layout.nodes as p (p.node.id)}
						{@const selected = selectedNodeId === p.node.id}
						{@const matched = searchMatches.has(p.node.id)}
						{@const dimmed = isNodeDimmed(p.node)}
						{@const totalRepoW =
							p.node.repos.length * 24 + Math.max(0, p.node.repos.length - 1) * 3}
						{@const startRepoX = (p.width - totalRepoW) / 2}
						<g
							data-node-id={p.node.id}
							transform="translate({p.x}, {p.y})"
							opacity={dimmed ? 0.22 : 1}
							class="cursor-pointer"
							onmouseenter={() => (hoveredNodeId = p.node.id)}
							onmouseleave={() => (hoveredNodeId = null)}
							onclick={() => (selectedNodeId = selected ? null : p.node.id)}
							role="button"
							tabindex="0"
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									selectedNodeId = selected ? null : p.node.id;
								}
							}}
						>
							<rect
								width={p.width}
								height={p.height}
								rx="9"
								fill={selected ? '#1e1b4b' : '#18181b'}
								stroke={selected
									? '#818cf8'
									: matched
										? '#facc15'
										: p.node.goedelIncompleteness
											? '#be123c88'
											: '#3f3f46'}
								stroke-width={selected || matched ? 2 : 1.2}
							/>
							<text
								x={p.width / 2}
								y="22"
								text-anchor="middle"
								fill={p.node.goedelIncompleteness ? '#fda4af' : '#f4f4f5'}
								font-size="12"
								font-weight="600"
								font-family="ui-sans-serif, system-ui, sans-serif"
							>
								{p.node.label}
							</text>
							{#each p.node.repos as r, rIdx (r)}
								{@const rx = startRepoX + rIdx * 27}
								<rect
									x={rx}
									y="33"
									width="24"
									height="14"
									rx="4"
									fill={REPO_COLORS[r].bg}
									stroke={REPO_COLORS[r].dot}
									stroke-opacity="0.55"
									stroke-width="0.7"
								/>
								<text
									x={rx + 12}
									y="43"
									text-anchor="middle"
									fill={REPO_COLORS[r].text}
									font-size="8.5"
									font-family="ui-monospace, monospace"
									font-weight="600"
								>
									{REPO_COLORS[r].short}
								</text>
							{/each}
						</g>
					{/each}
				</svg>
			</div>
		</div>

		<!-- Inspector Panel -->
		{#if selectedNode}
			{@const linkedLogic = selectedNode.logicInfoId
				? logicInfoById.get(selectedNode.logicInfoId)
				: undefined}
			<aside
				class="flex h-[74vh] min-h-[540px] flex-col overflow-y-auto rounded-xl border border-zinc-800 bg-zinc-900/70 p-4"
			>
				<div class="flex items-start justify-between gap-2">
					<div>
						<h3 class="text-base font-bold text-indigo-300">{selectedNode.label}</h3>
						{#if selectedNode.subtitle}
							<p class="mt-0.5 text-xs text-zinc-400">{selectedNode.subtitle}</p>
						{/if}
					</div>
					<button
						type="button"
						onclick={() => (selectedNodeId = null)}
						class="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
					>
						<X class="h-4 w-4" />
					</button>
				</div>

				{#if selectedNode.rawKey}
					<div
						class="mt-2 rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
					>
						arithmetic.json key: <span class="text-zinc-200">{selectedNode.rawKey}</span>
					</div>
				{/if}

				{#if selectedNode.goedelIncompleteness}
					<div
						class="mt-2 rounded border border-rose-800/50 bg-rose-950/30 px-2.5 py-1 text-[11px] text-rose-300"
					>
						Expresses arithmetic / subject to Gödel incompleteness (with Q/PA axioms where
						applicable)
					</div>
				{/if}

				<!-- Libraries -->
				<div class="mt-4">
					<div class="text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">
						Implemented In Libraries ({selectedNode.repos.length})
					</div>
					<div class="mt-1.5 flex flex-wrap gap-1.5">
						{#each selectedNode.repos as r (r)}
							<button
								type="button"
								onclick={() => linkedLogic && onSelectLogic(linkedLogic, r)}
								class="inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors hover:brightness-125"
								style="border-color: {REPO_COLORS[r].dot}66; background: {REPO_COLORS[r]
									.bg}55; color: {REPO_COLORS[r].text}"
							>
								<span class="h-2 w-2 rounded-full" style="background: {REPO_COLORS[r].dot}"></span>
								{REPO_LABELS[r]}
								{#if linkedLogic}
									<ExternalLink class="h-3 w-3 opacity-70" />
								{/if}
							</button>
						{/each}
					</div>
				</div>

				{#if linkedLogic}
					<button
						type="button"
						onclick={() => onSelectLogic(linkedLogic)}
						class="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/40 px-3 py-1.5 text-xs font-medium text-indigo-200 hover:bg-indigo-900/50"
					>
						<Info class="h-3.5 w-3.5" />
						Inspect Grammars & Files ({linkedLogic.shortName})
					</button>
				{/if}

				<!-- Relations -->
				<div class="mt-4 space-y-3 text-xs">
					{#if selectedNodeRelations.equiv.length > 0}
						<div>
							<div class="font-semibold text-amber-300">Equivalent (≊)</div>
							<div class="mt-1 space-y-1">
								{#each selectedNodeRelations.equiv as rel (rel.edge.id)}
									<button
										type="button"
										onclick={() => (selectedNodeId = rel.other.id)}
										class="block w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-left hover:border-amber-600/50"
									>
										<div class="font-medium text-zinc-200">≊ {rel.other.label}</div>
										{#if rel.edge.note}
											<div class="text-[11px] text-zinc-500">{rel.edge.note}</div>
										{/if}
									</button>
								{/each}
							</div>
						</div>
					{/if}

					{#if selectedNodeRelations.stronger.length > 0}
						<div>
							<div class="font-semibold text-emerald-300">Stronger / Extensions (⪯ / ⪱)</div>
							<div class="mt-1 space-y-1">
								{#each selectedNodeRelations.stronger as rel (rel.edge.id)}
									<button
										type="button"
										onclick={() => (selectedNodeId = rel.other.id)}
										class="block w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-left hover:border-indigo-500/50"
									>
										<div class="font-medium text-zinc-200">
											{rel.edge.type === 'ssub' ? '⪱' : '⪯'}
											{rel.other.label}
										</div>
										{#if rel.edge.note}
											<div class="text-[11px] text-zinc-500">{rel.edge.note}</div>
										{/if}
									</button>
								{/each}
							</div>
						</div>
					{/if}

					{#if selectedNodeRelations.weaker.length > 0}
						<div>
							<div class="font-semibold text-zinc-300">Weaker / Sublogics (⪯ / ⪱)</div>
							<div class="mt-1 space-y-1">
								{#each selectedNodeRelations.weaker as rel (rel.edge.id)}
									<button
										type="button"
										onclick={() => (selectedNodeId = rel.other.id)}
										class="block w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-left hover:border-indigo-500/50"
									>
										<div class="font-medium text-zinc-200">
											{rel.other.label}
											{rel.edge.type === 'ssub' ? '⪱' : '⪯'} this
										</div>
										{#if rel.edge.note}
											<div class="text-[11px] text-zinc-500">{rel.edge.note}</div>
										{/if}
									</button>
								{/each}
							</div>
						</div>
					{/if}

					{#if selectedNodeRelations.translations.length > 0}
						<div>
							<div class="flex items-center gap-1 font-semibold text-sky-300">
								<GitCompareArrows class="h-3.5 w-3.5" />
								Translations / Interpretations
							</div>
							<div class="mt-1 space-y-1">
								{#each selectedNodeRelations.translations as rel (rel.edge.id)}
									<button
										type="button"
										onclick={() => (selectedNodeId = rel.other.id)}
										class="block w-full rounded border border-zinc-800 bg-zinc-950 px-2.5 py-1.5 text-left hover:border-sky-500/50"
									>
										<div class="font-medium text-sky-200">
											{rel.dir === 'out' ? '↝' : '⇜'}
											{rel.other.label}
											{#if rel.edge.label}
												<span
													class="ml-1 rounded bg-sky-950 px-1.5 py-0.5 text-[10px] text-sky-300"
												>
													{rel.edge.label}
												</span>
											{/if}
										</div>
										{#if rel.edge.note}
											<div class="text-[11px] text-zinc-500">{rel.edge.note}</div>
										{/if}
									</button>
								{/each}
							</div>
						</div>
					{/if}
				</div>

				<!-- Evidence References -->
				{#if selectedNodeRelations.stronger.some((r) => r.edge.evidence?.length) || selectedNodeRelations.weaker.some((r) => r.edge.evidence?.length) || selectedNodeRelations.equiv.some((r) => r.edge.evidence?.length) || selectedNodeRelations.translations.some((r) => r.edge.evidence?.length)}
					<div class="mt-4 border-t border-zinc-800 pt-3">
						<div class="text-[11px] font-semibold tracking-wide text-zinc-400 uppercase">
							Evidence References
						</div>
						<div class="mt-1.5 space-y-1">
							{#each [...selectedNodeRelations.stronger, ...selectedNodeRelations.weaker, ...selectedNodeRelations.equiv, ...selectedNodeRelations.translations] as rel (rel.edge.id)}
								{#each rel.edge.evidence ?? [] as ev, evIdx (evIdx)}
									<div class="rounded bg-zinc-950 px-2 py-1 font-mono text-[10px] text-zinc-500">
										<span class="text-zinc-400">{rel.edge.id}:</span>
										{ev.repo}/{ev.file}:{ev.line}
									</div>
								{/each}
							{/each}
						</div>
					</div>
				{/if}
			</aside>
		{/if}
	</div>
</div>
