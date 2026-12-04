<script lang="ts">
	import type { RenderedArrow } from '../data/types';
	import { bezierPath } from '../utils/tree-helpers';

	interface Props {
		width: number;
		height: number;
		arrows: RenderedArrow[];
		focusedLinkIds: ReadonlySet<string>;
		onHoverLink: (id: string | null) => void;
		onToggleSelectLink: (id: string) => void;
	}

	let { width, height, arrows, focusedLinkIds, onHoverLink, onToggleSelectLink }: Props = $props();
</script>

<svg class="pointer-events-none absolute inset-0 z-20 overflow-visible" {width} {height}>
	<defs>
		<marker
			id="arrow-red"
			viewBox="0 0 10 10"
			refX="8"
			refY="5"
			markerWidth="5"
			markerHeight="5"
			orient="auto-start-reverse"
		>
			<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#ef4444" />
		</marker>
		<marker
			id="arrow-green"
			viewBox="0 0 10 10"
			refX="8"
			refY="5"
			markerWidth="5"
			markerHeight="5"
			orient="auto-start-reverse"
		>
			<path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#22c55e" />
		</marker>
	</defs>

	{#each arrows as arrow (arrow.link.id)}
		{@const hasFocus = focusedLinkIds.size > 0}
		{@const isFocused = focusedLinkIds.has(arrow.link.id)}
		{@const isSnapped = arrow.snappedLeft || arrow.snappedRight}
		{@const strokeColor = arrow.link.kind === 'same-history' ? '#ef4444' : '#22c55e'}
		{@const marker = arrow.link.kind === 'same-history' ? 'url(#arrow-red)' : 'url(#arrow-green)'}
		{@const d = bezierPath(arrow)}

		<path
			{d}
			fill="none"
			stroke={strokeColor}
			stroke-width={isFocused ? 2.6 : 1.6}
			stroke-dasharray={isSnapped ? '4 4' : undefined}
			stroke-opacity={hasFocus ? (isFocused ? 1 : 0.14) : isSnapped ? 0.35 : 0.72}
			marker-start={marker}
			marker-end={marker}
			class="transition-opacity duration-150"
		/>

		<path
			{d}
			fill="none"
			stroke="transparent"
			stroke-width="12"
			class="pointer-events-auto cursor-pointer focus:outline-none"
			role="button"
			tabindex="0"
			aria-label={`${arrow.link.label}: ${arrow.link.sui} to ${arrow.link.aptos}`}
			onmouseenter={() => onHoverLink(arrow.link.id)}
			onmouseleave={() => onHoverLink(null)}
			onclick={() => onToggleSelectLink(arrow.link.id)}
			onkeydown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					onToggleSelectLink(arrow.link.id);
				}
			}}
		/>
	{/each}
</svg>
