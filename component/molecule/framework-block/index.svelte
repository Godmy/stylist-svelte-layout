<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlP from '$stylist/html/component/atom/p/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import type { RecipeFrameworkBlock } from '$stylist/layout/interface/recipe/framework-block';

	let { block, empty, children, class: className = '' }: RecipeFrameworkBlock = $props();
	const items = $derived(block.items ?? []);
</script>

<HtmlDiv
	class={['layout-framework-block', className].filter(Boolean).join(' ')}
	data-tone={block.tone ?? 'neutral'}
	data-block={block.id}
>
	<HtmlDiv class="layout-framework-block__header">
		<HtmlStrong class="layout-framework-block__title">{block.title}</HtmlStrong>
		{#if block.value}<HtmlSpan class="layout-framework-block__value">{block.value}</HtmlSpan>{/if}
	</HtmlDiv>
	{#if block.hint}<HtmlP class="layout-framework-block__hint">{block.hint}</HtmlP>{/if}
	{#if items.length}
		<HtmlUl class="layout-framework-block__items">
			{#each items as item, index (index)}
				<HtmlLi class="layout-framework-block__item">{item}</HtmlLi>
			{/each}
		</HtmlUl>
	{:else if empty}
		<HtmlP class="layout-framework-block__empty">{empty}</HtmlP>
	{/if}
	{#if children}{@render children()}{/if}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-framework-block) {
				--framework-block-accent: var(--color-border-primary);
				display: grid;
				align-content: start;
				gap: calc(var(--space-2) * var(--density-scale, 1));
				min-width: 0;
				height: 100%;
				box-sizing: border-box;
				padding: calc(var(--space-3) * var(--density-scale, 1));
				border: 1px solid var(--color-border-primary);
				border-top: 3px solid var(--framework-block-accent);
				border-radius: var(--radius-2, 0.5rem);
				background: var(--framework-block-background, var(--color-background-primary));
				color: var(--color-text-primary);
			}
			:where(.layout-framework-block[data-tone='positive']) {
				--framework-block-accent: var(--color-success-500);
			}
			:where(.layout-framework-block[data-tone='negative']) {
				--framework-block-accent: var(--color-danger-500);
			}
			:where(.layout-framework-block[data-tone='accent']) {
				--framework-block-accent: var(--color-primary-500);
			}
			:where(.layout-framework-block__header) {
				display: flex;
				align-items: baseline;
				justify-content: space-between;
				gap: var(--space-2);
			}
			:where(.layout-framework-block__value) {
				flex: none;
				padding: 0 var(--space-1-5, 0.375rem);
				border-radius: var(--radius-1, 0.25rem);
				background: var(--color-background-secondary);
				font-size: 0.875em;
				font-weight: var(--font-weight-semibold, 600);
			}
			:where(.layout-framework-block__hint) {
				margin: 0;
				color: var(--color-text-secondary);
				font-size: 0.875em;
			}
			:where(.layout-framework-block__items) {
				display: grid;
				gap: var(--space-1);
				margin: 0;
				padding-left: 1.1em;
			}
			:where(.layout-framework-block__empty) {
				margin: 0;
				color: var(--color-text-tertiary);
				font-size: 0.875em;
			}
		}
	}
</style>
