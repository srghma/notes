<script lang="ts">
	import { ChevronDown, ChevronRight, Folder, FolderOpen, Package } from '@lucide/svelte';
	import type { Counts, FlatTreeRow } from '../data/types';

	interface Props {
		row: FlatTreeRow;
		side: 'sui' | 'aptos';
		isExpanded: boolean;
		isConnected: boolean;
		hasSubtreeConn: boolean;
		counts: Counts;
		isSelected: boolean;
		isHovered: boolean;
		isHighlighted: boolean;
		onToggle: (path: string) => void;
		onHover: (path: string | null) => void;
		onSelect: (path: string) => void;
	}

	let {
		row,
		side,
		isExpanded,
		isConnected,
		hasSubtreeConn,
		counts,
		isSelected,
		isHovered,
		isHighlighted,
		onToggle,
		onHover,
		onSelect
	}: Props = $props();

	let node = $derived(row.node);
</script>

<div
	data-node-side={side}
	data-node-path={node.path}
	role="treeitem"
	aria-selected={isSelected}
	aria-expanded={row.hasChildren ? isExpanded : undefined}
	tabindex="0"
	onmouseenter={() => onHover(node.path)}
	onmouseleave={() => onHover(null)}
	onclick={() => {
		if (isConnected) {
			onSelect(node.path);
		} else if (row.hasChildren) {
			onToggle(node.path);
		}
	}}
	onkeydown={(e) => {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			if (row.hasChildren) onToggle(node.path);
		}
	}}
	style:padding-left={`${row.depth * 14 + 6}px`}
	class={[
		'group flex h-7 cursor-pointer items-center gap-1.5 rounded pr-2 text-xs transition-colors select-none',
		isSelected
			? 'bg-amber-500/20 ring-1 ring-amber-400/70'
			: isHighlighted
				? 'bg-sky-500/15 ring-1 ring-sky-400/50'
				: isHovered
					? 'bg-zinc-800/80'
					: isConnected
						? 'bg-zinc-900/70 hover:bg-zinc-800/70'
						: 'hover:bg-zinc-900/60'
	]}
>
	<button
		type="button"
		aria-label={isExpanded ? 'Collapse folder' : 'Expand folder'}
		onclick={(e) => {
			e.stopPropagation();
			if (row.hasChildren) onToggle(node.path);
		}}
		class={[
			'flex h-4 w-4 shrink-0 items-center justify-center rounded text-zinc-400 hover:bg-zinc-700/60 hover:text-zinc-100',
			!row.hasChildren && 'invisible'
		]}
	>
		{#if isExpanded}
			<ChevronDown class="h-3.5 w-3.5" />
		{:else}
			<ChevronRight class="h-3.5 w-3.5" />
		{/if}
	</button>

	<span class="shrink-0">
		{#if node.crateNames?.length}
			<Package class={['h-3.5 w-3.5', isConnected ? 'text-amber-400' : 'text-zinc-500']} />
		{:else if isExpanded}
			<FolderOpen class={['h-3.5 w-3.5', hasSubtreeConn ? 'text-sky-400' : 'text-zinc-500']} />
		{:else}
			<Folder class={['h-3.5 w-3.5', hasSubtreeConn ? 'text-sky-400/80' : 'text-zinc-600']} />
		{/if}
	</span>

	<span
		class={[
			'truncate font-mono',
			isConnected
				? 'font-semibold text-zinc-100'
				: hasSubtreeConn
					? 'text-zinc-300'
					: 'text-zinc-500'
		]}
		title={node.path || node.name}
	>
		{node.name}
	</span>

	{#if node.crateNames?.length && node.crateNames[0] !== node.name}
		<span
			class="py-0.2 hidden truncate rounded bg-zinc-800 px-1 font-mono text-[10px] text-zinc-400 xl:inline"
			title={node.crateNames.join(', ')}
		>
			{node.crateNames[0]}
		</span>
	{/if}

	<span class="ml-auto flex shrink-0 items-center gap-1">
		{#if counts.red > 0}
			<span
				class={[
					'rounded-full px-1.5 py-0 font-mono text-[10px] leading-4',
					isConnected
						? 'bg-red-500/25 text-red-300 ring-1 ring-red-500/40'
						: 'bg-red-950/60 text-red-400/70'
				]}
				title={`${counts.red} same-history link(s)`}
			>
				{counts.red}
			</span>
		{/if}
		{#if counts.green > 0}
			<span
				class={[
					'rounded-full px-1.5 py-0 font-mono text-[10px] leading-4',
					isConnected
						? 'bg-emerald-500/25 text-emerald-300 ring-1 ring-emerald-500/40'
						: 'bg-emerald-950/60 text-emerald-400/70'
				]}
				title={`${counts.green} same-role link(s)`}
			>
				{counts.green}
			</span>
		{/if}
	</span>
</div>
