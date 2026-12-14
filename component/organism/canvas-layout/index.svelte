<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import { serializeCanvasLayoutAreas } from '$stylist/layout/function/serialize/canvas-layout-areas';
	import type { RecipeCanvasLayout } from '$stylist/layout/interface/recipe/canvas-layout';

	let {
		blocks,
		areas,
		empty,
		block,
		class: className = '',
		...rest
	}: RecipeCanvasLayout = $props();

	const template = $derived(serializeCanvasLayoutAreas(areas));
	const columns = $derived(areas[0]?.trim().split(/\s+/).length ?? 1);
</script>

<HtmlDiv
	{...rest}
	class={['layout-canvas', className].filter(Boolean).join(' ')}
	style="--canvas-areas: {template}; --canvas-columns: {columns}"
>
	{#each blocks as item, index (item.id)}
		<HtmlDiv class="layout-canvas__zone" style="grid-area: {item.id}">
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
			:where(.layout-canvas) {
				display: grid;
				grid-template-columns: repeat(var(--canvas-columns), minmax(0, 1fr));
				grid-template-areas: var(--canvas-areas);
				gap: calc(var(--space-2) * var(--density-scale, 1));
				container-type: inline-size;
			}
			:where(.layout-canvas__zone) {
				min-width: 0;
				min-height: var(--canvas-zone-min-height, 8rem);
			}
			@media (max-width: 720px) {
				:where(.layout-canvas) {
					grid-template-columns: minmax(0, 1fr);
					grid-template-areas: none;
				}
				:where(.layout-canvas__zone) {
					grid-area: auto !important;
				}
			}
		}
	}
</style>
