<script lang="ts">
	import HtmlOl from '$stylist/html/component/molecule/ol/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import type { RecipePyramidLayout } from '$stylist/layout/interface/recipe/pyramid-layout';

	let {
		blocks,
		direction = 'up',
		empty,
		block,
		class: className = '',
		...rest
	}: RecipePyramidLayout = $props();
</script>

<HtmlOl
	{...rest}
	class={['layout-pyramid', `layout-pyramid--${direction}`, className].filter(Boolean).join(' ')}
	style="--pyramid-last: {Math.max(blocks.length - 1, 1)}"
>
	{#each blocks as item, index (item.id)}
		<HtmlLi class="layout-pyramid__tier" style="--pyramid-tier: {index}">
			{#if block}
				{@render block(item, index)}
			{:else}
				<FrameworkBlock block={item} {empty} />
			{/if}
		</HtmlLi>
	{/each}
</HtmlOl>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-pyramid) {
				display: grid;
				justify-items: center;
				gap: calc(var(--space-2) * var(--density-scale, 1));
				margin: 0;
				padding: 0;
				list-style: none;
			}
			:where(.layout-pyramid__tier) {
				--pyramid-step: calc(var(--pyramid-tier) / var(--pyramid-last));
				width: calc(
					var(--pyramid-min, 40%) + (100% - var(--pyramid-min, 40%)) * var(--pyramid-step)
				);
				min-width: min(100%, 14rem);
				text-align: center;
			}
			:where(.layout-pyramid--down .layout-pyramid__tier) {
				--pyramid-step: calc(1 - var(--pyramid-tier) / var(--pyramid-last));
			}
			:where(.layout-pyramid__tier .layout-framework-block__items) {
				justify-items: center;
				padding-left: 0;
				list-style-position: inside;
			}
			:where(.layout-pyramid__tier .layout-framework-block__header) {
				justify-content: center;
			}
		}
	}
</style>
