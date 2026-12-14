<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import { transformMatrixLayoutRows } from '$stylist/layout/function/transform/matrix-layout-rows';
	import type { RecipeMatrixLayout } from '$stylist/layout/interface/recipe/matrix-layout';

	let {
		blocks,
		columns = 2,
		columnLabels,
		rowLabels,
		xAxis,
		yAxis,
		empty,
		block,
		class: className = '',
		...rest
	}: RecipeMatrixLayout = $props();

	const rows = $derived(transformMatrixLayoutRows(blocks, columns));
	const labelled = $derived(Boolean(rowLabels?.length));
	const template = $derived(
		`${labelled ? 'max-content ' : ''}repeat(${Math.max(1, columns)}, minmax(0, 1fr))`
	);
</script>

<HtmlDiv
	{...rest}
	class={['layout-matrix', yAxis && 'layout-matrix--y', className].filter(Boolean).join(' ')}
>
	{#if yAxis}<HtmlSpan class="layout-matrix__axis layout-matrix__axis--y">{yAxis}</HtmlSpan>{/if}
	<HtmlDiv class="layout-matrix__grid" style="--matrix-template: {template}">
		{#if columnLabels?.length}
			{#if labelled}<HtmlSpan class="layout-matrix__corner"></HtmlSpan>{/if}
			{#each columnLabels as label, index (index)}
				<HtmlSpan class="layout-matrix__label layout-matrix__label--column">{label}</HtmlSpan>
			{/each}
		{/if}
		{#each rows as row, rowIndex (rowIndex)}
			{#if labelled}
				<HtmlSpan class="layout-matrix__label layout-matrix__label--row"
					>{rowLabels?.[rowIndex] ?? ''}</HtmlSpan
				>
			{/if}
			{#each row as item, cellIndex (item.id)}
				<HtmlDiv class="layout-matrix__cell">
					{#if block}
						{@render block(item, rowIndex * columns + cellIndex)}
					{:else}
						<FrameworkBlock block={item} {empty} />
					{/if}
				</HtmlDiv>
			{/each}
		{/each}
	</HtmlDiv>
	{#if xAxis}<HtmlSpan class="layout-matrix__axis layout-matrix__axis--x">{xAxis}</HtmlSpan>{/if}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-matrix) {
				display: grid;
				grid-template-columns: minmax(0, 1fr);
				gap: var(--space-2);
				container-type: inline-size;
			}
			:where(.layout-matrix--y) {
				grid-template-columns: max-content minmax(0, 1fr);
			}
			:where(.layout-matrix__grid) {
				display: grid;
				grid-template-columns: var(--matrix-template);
				gap: calc(var(--space-3) * var(--density-scale, 1));
			}
			:where(.layout-matrix__label) {
				align-self: center;
				color: var(--color-text-secondary);
				font-size: 0.8125em;
				font-weight: var(--font-weight-semibold, 600);
				text-transform: uppercase;
				letter-spacing: 0.04em;
			}
			:where(.layout-matrix__label--column) {
				text-align: center;
			}
			:where(.layout-matrix__label--row) {
				writing-mode: vertical-rl;
				transform: rotate(180deg);
				justify-self: center;
			}
			:where(.layout-matrix__cell) {
				min-width: 0;
			}
			:where(.layout-matrix__axis) {
				color: var(--color-text-secondary);
				font-size: 0.875em;
			}
			:where(.layout-matrix__axis--x) {
				grid-column: -2;
				justify-self: center;
			}
			:where(.layout-matrix__axis--x)::after {
				content: ' →';
			}
			:where(.layout-matrix__axis--y) {
				writing-mode: vertical-rl;
				transform: rotate(180deg);
				align-self: center;
			}
			:where(.layout-matrix__axis--y)::after {
				content: ' →';
			}
			@container (max-width: 480px) {
				:where(.layout-matrix__grid) {
					grid-template-columns: minmax(0, 1fr);
				}
				:where(.layout-matrix__corner, .layout-matrix__label) {
					display: none;
				}
			}
		}
	}
</style>
