<script lang="ts">
	import { tick } from 'svelte';
	import { SvelteSet } from 'svelte/reactivity';
	import ArrowOverlay from '../lib/components/ArrowOverlay.svelte';
	import HeaderBar from '../lib/components/HeaderBar.svelte';
	import TreePane from '../lib/components/TreePane.svelte';
	import { aptosCoreTree } from '../lib/data/aptos-core-tree';
	import { doSameLinks } from '../lib/data/do-same-links';
	import { sameHistoryLinks } from '../lib/data/same-history-links';
	import { suiTree } from '../lib/data/sui-tree';
	import type { RenderedArrow, RepoLink } from '../lib/data/types';
	import {
		buildRepoMetadata,
		buildSearchFilter,
		computeDefaultExpanded,
		computeRenderedArrows,
		flattenVisibleTree,
		mergeSearchExpanded,
		toStringSet
	} from '../lib/utils/tree-helpers';

	const allLinks: RepoLink[] = [...sameHistoryLinks, ...doSameLinks];

	let showRed = $state(true);
	let showGreen = $state(true);
	let onlyConnectedBranches = $state(false);
	let searchQuery = $state('');

	let activeLinks = $derived(
		allLinks.filter((l) => (l.kind === 'same-history' ? showRed : showGreen))
	);

	let suiMeta = $derived(buildRepoMetadata(suiTree.root, activeLinks, 'sui'));
	let aptosMeta = $derived(buildRepoMetadata(aptosCoreTree.root, activeLinks, 'aptos'));

	const expandedSui = new SvelteSet<string>(
		computeDefaultExpanded(toStringSet(allLinks.map((l) => l.sui)))
	);
	const expandedAptos = new SvelteSet<string>(
		computeDefaultExpanded(toStringSet(allLinks.map((l) => l.aptos)))
	);

	let suiSearchFilter = $derived(buildSearchFilter(suiTree.root, searchQuery));
	let aptosSearchFilter = $derived(buildSearchFilter(aptosCoreTree.root, searchQuery));

	let effectiveExpandedSui = $derived(mergeSearchExpanded(expandedSui, suiSearchFilter));
	let effectiveExpandedAptos = $derived(mergeSearchExpanded(expandedAptos, aptosSearchFilter));

	let suiRows = $derived(
		flattenVisibleTree(
			suiTree.root,
			effectiveExpandedSui,
			suiMeta.subtreeHasConn,
			suiSearchFilter,
			onlyConnectedBranches
		)
	);
	let aptosRows = $derived(
		flattenVisibleTree(
			aptosCoreTree.root,
			effectiveExpandedAptos,
			aptosMeta.subtreeHasConn,
			aptosSearchFilter,
			onlyConnectedBranches
		)
	);

	let selectedLinkId = $state<string | null>(null);
	let hoveredLinkId = $state<string | null>(null);
	let selectedNode = $state<{ side: 'sui' | 'aptos'; path: string } | null>(null);
	let hoveredNode = $state<{ side: 'sui' | 'aptos'; path: string } | null>(null);

	let focusedLinks = $derived.by(() => {
		const linkId = hoveredLinkId ?? selectedLinkId;
		if (linkId) {
			const found = activeLinks.find((l) => l.id === linkId);
			return found ? [found] : [];
		}
		const node = hoveredNode ?? selectedNode;
		if (node) {
			return activeLinks.filter((l) =>
				node.side === 'sui' ? l.sui === node.path : l.aptos === node.path
			);
		}
		return [];
	});

	let focusedLinkIds = $derived(toStringSet(focusedLinks.map((l) => l.id)));
	let highlightedSuiPaths = $derived(toStringSet(focusedLinks.map((l) => l.sui)));
	let highlightedAptosPaths = $derived(toStringSet(focusedLinks.map((l) => l.aptos)));

	function replaceSet(target: SvelteSet<string>, items: Iterable<string>) {
		target.clear();
		for (const item of items) target.add(item);
	}

	function togglePath(target: SvelteSet<string>, path: string) {
		if (target.has(path)) target.delete(path);
		else target.add(path);
	}

	let boardEl = $state<HTMLDivElement | null>(null);
	let arrows = $state<RenderedArrow[]>([]);
	let svgSize = $state({ width: 0, height: 0 });

	async function recomputeArrows() {
		await tick();
		if (!boardEl) return;
		const measured = computeRenderedArrows(boardEl, activeLinks);
		svgSize = { width: measured.width, height: measured.height };
		arrows = measured.arrows;
	}

	$effect(() => {
		void suiRows;
		void aptosRows;
		void activeLinks;
		void recomputeArrows();
	});

	$effect(() => {
		if (!boardEl) return;
		const handleResize = () => {
			void recomputeArrows();
		};
		const ro = new ResizeObserver(handleResize);
		ro.observe(boardEl);
		window.addEventListener('resize', handleResize);
		return () => {
			ro.disconnect();
			window.removeEventListener('resize', handleResize);
		};
	});
</script>

<div class="min-h-screen bg-zinc-950 text-zinc-100">
	<HeaderBar
		suiDirCount={suiTree.dirCount}
		aptosDirCount={aptosCoreTree.dirCount}
		redCount={sameHistoryLinks.length}
		greenCount={doSameLinks.length}
		{showRed}
		{showGreen}
		{onlyConnectedBranches}
		{searchQuery}
		{focusedLinks}
		hasSelection={Boolean(selectedLinkId || selectedNode)}
		onToggleRed={() => (showRed = !showRed)}
		onToggleGreen={() => (showGreen = !showGreen)}
		onToggleConnectedOnly={() => (onlyConnectedBranches = !onlyConnectedBranches)}
		onSearchChange={(v) => (searchQuery = v)}
		onResetDefault={() => {
			replaceSet(expandedSui, computeDefaultExpanded(suiMeta.connected));
			replaceSet(expandedAptos, computeDefaultExpanded(aptosMeta.connected));
		}}
		onCollapseAll={() => {
			replaceSet(expandedSui, ['']);
			replaceSet(expandedAptos, ['']);
		}}
		onExpandAll={() => {
			replaceSet(expandedSui, suiMeta.allDirPaths);
			replaceSet(expandedAptos, aptosMeta.allDirPaths);
		}}
		onClearSelection={() => {
			selectedLinkId = null;
			selectedNode = null;
		}}
	/>

	<main class="mx-auto max-w-[1800px] px-4 py-4">
		<div
			bind:this={boardEl}
			class="relative grid grid-cols-[minmax(280px,1fr)_180px_minmax(280px,1fr)] items-start gap-0"
		>
			<TreePane
				title="MystenLabs/sui"
				titleColorClass="text-sky-300"
				rootPath={suiTree.rootPath}
				side="sui"
				rows={suiRows}
				expandedPaths={effectiveExpandedSui}
				metadata={suiMeta}
				selectedPath={selectedNode?.side === 'sui' ? selectedNode.path : null}
				hoveredPath={hoveredNode?.side === 'sui' ? hoveredNode.path : null}
				highlightedPaths={highlightedSuiPaths}
				onToggle={(p) => togglePath(expandedSui, p)}
				onHover={(p) => (hoveredNode = p !== null ? { side: 'sui', path: p } : null)}
				onSelect={(p) => {
					selectedLinkId = null;
					selectedNode =
						selectedNode?.side === 'sui' && selectedNode.path === p
							? null
							: { side: 'sui', path: p };
				}}
			/>

			<div class="h-full" aria-hidden="true"></div>

			<TreePane
				title="aptos-labs/aptos-core"
				titleColorClass="text-amber-300"
				rootPath={aptosCoreTree.rootPath}
				side="aptos"
				rows={aptosRows}
				expandedPaths={effectiveExpandedAptos}
				metadata={aptosMeta}
				selectedPath={selectedNode?.side === 'aptos' ? selectedNode.path : null}
				hoveredPath={hoveredNode?.side === 'aptos' ? hoveredNode.path : null}
				highlightedPaths={highlightedAptosPaths}
				onToggle={(p) => togglePath(expandedAptos, p)}
				onHover={(p) => (hoveredNode = p !== null ? { side: 'aptos', path: p } : null)}
				onSelect={(p) => {
					selectedLinkId = null;
					selectedNode =
						selectedNode?.side === 'aptos' && selectedNode.path === p
							? null
							: { side: 'aptos', path: p };
				}}
			/>

			<ArrowOverlay
				width={svgSize.width}
				height={svgSize.height}
				{arrows}
				{focusedLinkIds}
				onHoverLink={(id) => (hoveredLinkId = id)}
				onToggleSelectLink={(id) => {
					selectedNode = null;
					selectedLinkId = selectedLinkId === id ? null : id;
				}}
			/>
		</div>
	</main>
</div>
