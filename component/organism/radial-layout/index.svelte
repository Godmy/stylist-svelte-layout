<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import { resolveRadialLayoutPoints } from '$stylist/layout/function/resolve/radial-layout-points';
	import { serializeRadialLayoutPolygon } from '$stylist/layout/function/serialize/radial-layout-polygon';
	import type { RecipeRadialLayout } from '$stylist/layout/interface/recipe/radial-layout';

	let {
		blocks,
		shape = 'wheel',
		centerTitle,
		centerHint,
		center,
		empty,
		block,
		class: className = '',
		...rest
	}: RecipeRadialLayout = $props();

	const points = $derived(resolveRadialLayoutPoints(blocks.length, 36));
	const outline = $derived(resolveRadialLayoutPoints(blocks.length, 42));
	const polygon = $derived(serializeRadialLayoutPolygon(outline));
</script>

<HtmlDiv
	{...rest}
	class={['layout-radial', `layout-radial--${shape}`, className].filter(Boolean).join(' ')}
>
	<svg class="layout-radial__backdrop" viewBox="0 0 100 100" aria-hidden="true">
		{#if shape === 'wheel'}
			<circle cx="50" cy="50" r="42" />
			{#each outline as point, index (index)}
				<line x1="50" y1="50" x2={point.x} y2={point.y} />
			{/each}
		{:else if blocks.length > 2}
			<polygon points={polygon} />
		{/if}
		{#if shape === 'prism'}
			<line x1="50" y1="6" x2="50" y2="94" />
			<line x1="6" y1="50" x2="94" y2="50" />
		{/if}
	</svg>
	<HtmlDiv class="layout-radial__center">
		{#if center}
			{@render center()}
		{:else if centerTitle}
			<HtmlStrong class="layout-radial__center-title">{centerTitle}</HtmlStrong>
			{#if centerHint}<HtmlSpan class="layout-radial__center-hint">{centerHint}</HtmlSpan>{/if}
		{/if}
	</HtmlDiv>
	{#each blocks as item, index (item.id)}
		<HtmlDiv
			class="layout-radial__item"
			style="--radial-x: {points[index]?.x ?? 50}%; --radial-y: {points[index]?.y ?? 50}%"
		>
			{#if block}
				{@render block(item, index)}
			{:else}
				<FrameworkBlock block={item} {empty} />
			{/if}
		</HtmlDiv>
	{/each}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-radial) {
				position: relative;
				width: 100%;
				max-width: var(--radial-max-width, 52rem);
				aspect-ratio: 1;
				margin-inline: auto;
				container-type: inline-size;
			}
			:where(.layout-radial__backdrop) {
				position: absolute;
				inset: 0;
				width: 100%;
				height: 100%;
				fill: none;
				stroke: var(--color-border-primary);
				stroke-width: 0.3;
			}
			:where(.layout-radial__center) {
				position: absolute;
				left: 50%;
				top: 50%;
				display: grid;
				justify-items: center;
				gap: var(--space-1);
				width: var(--radial-center-width, 22%);
				transform: translate(-50%, -50%);
				text-align: center;
			}
			:where(.layout-radial__center-hint) {
				color: var(--color-text-secondary);
				font-size: 0.8125em;
			}
			:where(.layout-radial__item) {
				position: absolute;
				left: var(--radial-x);
				top: var(--radial-y);
				width: var(--radial-item-width, 26%);
				transform: translate(-50%, -50%);
			}
			@container (max-width: 560px) {
				:where(.layout-radial) {
					display: grid;
					gap: var(--space-2);
					aspect-ratio: auto;
				}
				:where(.layout-radial__backdrop) {
					display: none;
				}
				:where(.layout-radial__center, .layout-radial__item) {
					position: static;
					width: auto;
					transform: none;
				}
			}
		}
	}
</style>
