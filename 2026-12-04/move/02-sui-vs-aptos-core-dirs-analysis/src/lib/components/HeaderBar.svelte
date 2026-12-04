<script lang="ts">
	import { RotateCcw, Search } from '@lucide/svelte';
	import type { RepoLink } from '../data/types';

	interface Props {
		suiDirCount: number;
		aptosDirCount: number;
		redCount: number;
		greenCount: number;
		showRed: boolean;
		showGreen: boolean;
		onlyConnectedBranches: boolean;
		searchQuery: string;
		focusedLinks: RepoLink[];
		hasSelection: boolean;
		onToggleRed: () => void;
		onToggleGreen: () => void;
		onToggleConnectedOnly: () => void;
		onSearchChange: (value: string) => void;
		onResetDefault: () => void;
		onCollapseAll: () => void;
		onExpandAll: () => void;
		onClearSelection: () => void;
	}

	let {
		suiDirCount,
		aptosDirCount,
		redCount,
		greenCount,
		showRed,
		showGreen,
		onlyConnectedBranches,
		searchQuery,
		focusedLinks,
		hasSelection,
		onToggleRed,
		onToggleGreen,
		onToggleConnectedOnly,
		onSearchChange,
		onResetDefault,
		onCollapseAll,
		onExpandAll,
		onClearSelection
	}: Props = $props();
</script>

<header class="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-950">
	<div class="mx-auto flex max-w-[1800px] flex-wrap items-center gap-3 px-4 py-3">
		<div class="mr-2">
			<h1 class="text-sm font-semibold tracking-tight text-zinc-100">
				sui <span class="text-zinc-500">↔</span> aptos-core
			</h1>
			<p class="text-[11px] text-zinc-400">
				{suiDirCount} sui dirs · {aptosDirCount} aptos dirs · {redCount + greenCount} links
			</p>
		</div>

		<button
			type="button"
			onclick={onToggleRed}
			class={[
				'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition',
				showRed
					? 'border-red-500/60 bg-red-950 text-red-200'
					: 'border-zinc-800 bg-zinc-900 text-zinc-500'
			]}
		>
			<span class="h-2 w-2 rounded-full bg-red-500"></span>
			Same History ({redCount})
		</button>

		<button
			type="button"
			onclick={onToggleGreen}
			class={[
				'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition',
				showGreen
					? 'border-emerald-500/60 bg-emerald-950 text-emerald-200'
					: 'border-zinc-800 bg-zinc-900 text-zinc-500'
			]}
		>
			<span class="h-2 w-2 rounded-full bg-emerald-500"></span>
			Same Role ({greenCount})
		</button>

		<button
			type="button"
			onclick={onToggleConnectedOnly}
			class={[
				'rounded-md border px-2.5 py-1 text-xs transition',
				onlyConnectedBranches
					? 'border-sky-500/60 bg-sky-950 text-sky-200'
					: 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
			]}
		>
			{onlyConnectedBranches ? 'Showing Connected Only' : 'Show Full Trees'}
		</button>

		<div class="relative ml-auto flex items-center">
			<Search class="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-zinc-500" />
			<input
				type="search"
				value={searchQuery}
				oninput={(e) => onSearchChange(e.currentTarget.value)}
				placeholder="Filter path or crate..."
				class="w-56 rounded-md border border-zinc-800 bg-zinc-900 py-1 pr-2.5 pl-8 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-sky-500 focus:outline-none"
			/>
		</div>

		<div class="flex items-center gap-1.5">
			<button
				type="button"
				onclick={onResetDefault}
				class="flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-300 hover:bg-zinc-800"
				title="Open all directories up to leaf connections"
			>
				<RotateCcw class="h-3 w-3" />
				Default Open
			</button>
			<button
				type="button"
				onclick={onCollapseAll}
				class="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
			>
				Collapse
			</button>
			<button
				type="button"
				onclick={onExpandAll}
				class="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
			>
				Expand All
			</button>
		</div>
	</div>

	<!-- Always-present fixed-height inspector bar (opaque, never jumps) -->
	<div class="border-t border-zinc-800 bg-zinc-900 px-4">
		<div
			class="mx-auto flex h-11 max-w-[1800px] items-center gap-x-6 overflow-x-auto text-xs whitespace-nowrap"
		>
			{#if focusedLinks.length > 0}
				{#each focusedLinks as link (link.id)}
					<div class="flex shrink-0 items-center gap-2">
						<span
							class={[
								'rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase',
								link.kind === 'same-history'
									? 'bg-red-950 text-red-300 ring-1 ring-red-500/40'
									: 'bg-emerald-950 text-emerald-300 ring-1 ring-emerald-500/40'
							]}
						>
							{link.kind === 'same-history' ? 'Same History' : 'Same Role'}
						</span>
						<span class="font-semibold text-zinc-100">{link.label}</span>
						<span class="font-mono text-zinc-400">{link.sui}</span>
						<span class="text-zinc-600">↔</span>
						<span class="font-mono text-zinc-400">{link.aptos}</span>
						<span class="text-zinc-300">— {link.reason}</span>
					</div>
				{/each}
				{#if hasSelection}
					<button
						type="button"
						onclick={onClearSelection}
						class="ml-auto shrink-0 text-[11px] text-zinc-400 underline hover:text-zinc-200"
					>
						Clear selection
					</button>
				{/if}
			{:else}
				<span class="text-zinc-500">
					Hover or click any red/green arrow or connected directory to inspect the relationship.
				</span>
			{/if}
		</div>
	</div>
</header>
