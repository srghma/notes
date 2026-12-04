<script lang="ts">
	import type { FlatTreeRow, RepoMetadata } from '../data/types';
	import TreeRow from './TreeRow.svelte';

	interface Props {
		title: string;
		titleColorClass: string;
		rootPath: string;
		side: 'sui' | 'aptos';
		rows: FlatTreeRow[];
		expandedPaths: ReadonlySet<string>;
		metadata: RepoMetadata;
		selectedPath: string | null;
		hoveredPath: string | null;
		highlightedPaths: ReadonlySet<string>;
		onToggle: (path: string) => void;
		onHover: (path: string | null) => void;
		onSelect: (path: string) => void;
	}

	let {
		title,
		titleColorClass,
		rootPath,
		side,
		rows,
		expandedPaths,
		metadata,
		selectedPath,
		hoveredPath,
		highlightedPaths,
		onToggle,
		onHover,
		onSelect
	}: Props = $props();

	const emptyCounts = { red: 0, green: 0 };
</script>

<section class="rounded-lg border border-zinc-800/90 bg-zinc-950 p-2">
	<div class="mb-2 flex items-center justify-between border-b border-zinc-800 px-2 pb-1.5">
		<span class={['font-mono text-xs font-bold', titleColorClass]}>{title}</span>
		<span class="truncate font-mono text-[10px] text-zinc-500">{rootPath}</span>
	</div>
	<div role="tree">
		{#each rows as row (row.node.path)}
			<TreeRow
				{row}
				{side}
				isExpanded={expandedPaths.has(row.node.path)}
				isConnected={metadata.connected.has(row.node.path)}
				hasSubtreeConn={metadata.subtreeHasConn.has(row.node.path)}
				counts={metadata.counts.get(row.node.path) ?? emptyCounts}
				isSelected={selectedPath === row.node.path}
				isHovered={hoveredPath === row.node.path}
				isHighlighted={highlightedPaths.has(row.node.path)}
				{onToggle}
				{onHover}
				{onSelect}
			/>
		{/each}
	</div>
</section>
