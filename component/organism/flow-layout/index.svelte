<script lang="ts">
	import HtmlOl from '$stylist/html/component/molecule/ol/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import type { RecipeFlowLayout } from '$stylist/layout/interface/recipe/flow-layout';

	let {
		blocks,
		variant = 'sequence',
		direction = 'row',
		empty,
		block,
		class: className = '',
		...rest
	}: RecipeFlowLayout = $props();
</script>

<HtmlOl
	{...rest}
	class={[
		'layout-flow',
		`layout-flow--${variant}`,
		variant === 'sequence' && `layout-flow--${direction}`,
		className
	]
		.filter(Boolean)
		.join(' ')}
	style="--flow-count: {blocks.length}; --flow-last: {Math.max(blocks.length - 1, 1)}"
>
	{#each blocks as item, index (item.id)}
		<HtmlLi class="layout-flow__step" style="--flow-step: {index}">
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
			:where(.layout-flow) {
				display: grid;
				margin: 0;
				padding: 0;
				list-style: none;
				container-type: inline-size;
			}
			:where(.layout-flow--row) {
				grid-template-columns: repeat(var(--flow-count), minmax(0, 1fr));
				gap: calc(var(--space-6) * var(--density-scale, 1));
			}
			:where(.layout-flow--column, .layout-flow--funnel) {
				gap: calc(var(--space-5) * var(--density-scale, 1));
			}
			:where(.layout-flow__step) {
				position: relative;
				min-width: 0;
			}
			:where(.layout-flow--sequence .layout-flow__step:not(:last-child))::after {
				position: absolute;
				color: var(--color-text-tertiary);
				font-weight: var(--font-weight-bold, 700);
			}
			:where(.layout-flow--row .layout-flow__step:not(:last-child))::after {
				content: '→';
				top: 50%;
				right: calc(var(--space-6) * var(--density-scale, 1) / -2);
				transform: translate(50%, -50%);
			}
			:where(.layout-flow--column .layout-flow__step:not(:last-child))::after {
				content: '↓';
				left: 50%;
				bottom: calc(var(--space-5) * var(--density-scale, 1) / -2);
				transform: translate(-50%, 50%);
			}
			:where(.layout-flow--funnel) {
				justify-items: center;
			}
			:where(.layout-flow--funnel .layout-flow__step) {
				width: calc(100% - (100% - var(--flow-min, 40%)) * var(--flow-step) / var(--flow-last));
				min-width: min(100%, 14rem);
			}
			@container (max-width: 640px) {
				:where(.layout-flow--row) {
					grid-template-columns: minmax(0, 1fr);
				}
				:where(.layout-flow--row .layout-flow__step:not(:last-child))::after {
					content: '↓';
					top: auto;
					right: auto;
					left: 50%;
					bottom: calc(var(--space-6) * var(--density-scale, 1) / -2);
					transform: translate(-50%, 50%);
				}
			}
		}
	}
</style>
