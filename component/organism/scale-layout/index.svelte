<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlMeter from '$stylist/html/component/atom/meter/index.svelte';
	import { countScaleLayoutSummary } from '$stylist/layout/function/count/scale-layout-summary';
	import type { RecipeScaleLayout } from '$stylist/layout/interface/recipe/scale-layout';

	let {
		items,
		max = 5,
		summaryLabel,
		class: className = '',
		...rest
	}: RecipeScaleLayout = $props();

	const summary = $derived(countScaleLayoutSummary(items, max));
</script>

<HtmlDiv {...rest} class={['layout-scale', className].filter(Boolean).join(' ')}>
	{#each items as item (item.id)}
		<HtmlDiv class="layout-scale__row" data-item={item.id}>
			<HtmlSpan class="layout-scale__label" id="layout-scale-{item.id}">{item.label}</HtmlSpan>
			<HtmlMeter
				class="layout-scale__meter"
				min={0}
				max={item.max ?? max}
				value={item.value}
				low={(item.max ?? max) / 3}
				high={((item.max ?? max) * 2) / 3}
				optimum={item.max ?? max}
				aria-labelledby="layout-scale-{item.id}"
			/>
			<HtmlSpan class="layout-scale__value">{item.value} / {item.max ?? max}</HtmlSpan>
			{#if item.hint}<HtmlSpan class="layout-scale__hint">{item.hint}</HtmlSpan>{/if}
		</HtmlDiv>
	{/each}
	{#if summaryLabel}
		<HtmlDiv class="layout-scale__row layout-scale__row--summary">
			<HtmlStrong class="layout-scale__label">{summaryLabel}</HtmlStrong>
			<HtmlMeter
				class="layout-scale__meter"
				min={0}
				{max}
				value={summary.average}
				aria-label={summaryLabel}
			/>
			<HtmlStrong class="layout-scale__value">{summary.average} / {max}</HtmlStrong>
		</HtmlDiv>
	{/if}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-scale) {
				display: grid;
				grid-template-columns: minmax(8rem, max-content) minmax(6rem, 1fr) max-content;
				gap: var(--space-2) var(--space-3);
				align-items: center;
			}
			:where(.layout-scale__row) {
				display: grid;
				grid-column: 1 / -1;
				grid-template-columns: subgrid;
				align-items: center;
			}
			:where(.layout-scale__row--summary) {
				padding-top: var(--space-2);
				border-top: 1px solid var(--color-border-primary);
			}
			:where(.layout-scale__meter) {
				width: 100%;
			}
			:where(.layout-scale__value) {
				font-variant-numeric: tabular-nums;
			}
			:where(.layout-scale__hint) {
				grid-column: 1 / -1;
				color: var(--color-text-secondary);
				font-size: 0.8125em;
			}
		}
	}
</style>
