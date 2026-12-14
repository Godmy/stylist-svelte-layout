<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import createTimelineLayoutState from '$stylist/layout/component/organism/timeline-layout/state.svelte';
	import type { RecipeTimelineLayout } from '$stylist/layout/interface/recipe/timeline-layout';

	let props: RecipeTimelineLayout = $props();
	const state = createTimelineLayoutState(() => props);
</script>

<HtmlDiv
	{...state.restProps}
	class={['layout-timeline', `layout-timeline--${state.mode}`, props.class]
		.filter(Boolean)
		.join(' ')}
>
	{#if state.mode === 'gantt'}
		{#if state.range}<HtmlSpan class="layout-timeline__range">{state.range}</HtmlSpan>{/if}
		<HtmlUl class="layout-timeline__rows">
			{#each state.rows as row (row.item.id)}
				<HtmlLi class="layout-timeline__row">
					<HtmlSpan class="layout-timeline__label">{row.item.title}</HtmlSpan>
					<HtmlDiv class="layout-timeline__track">
						<HtmlDiv
							class="layout-timeline__bar"
							data-tone={row.item.tone ?? 'accent'}
							style="--timeline-offset: {row.offset}%; --timeline-width: {row.width}%"
							title={state.period(row.item)}
						></HtmlDiv>
					</HtmlDiv>
					<HtmlSpan class="layout-timeline__period">{state.period(row.item)}</HtmlSpan>
				</HtmlLi>
			{/each}
		</HtmlUl>
	{:else if state.mode === 'calendar'}
		{#each state.months as group (group.key)}
			<HtmlDiv class="layout-timeline__month">
				<HtmlStrong class="layout-timeline__month-title">{state.month(group.key)}</HtmlStrong>
				<HtmlUl class="layout-timeline__entries">
					{#each group.items as item (item.id)}
						<HtmlLi class="layout-timeline__entry" data-tone={item.tone ?? 'neutral'}>
							<HtmlSpan class="layout-timeline__period">{state.period(item)}</HtmlSpan>
							<HtmlSpan class="layout-timeline__label">{item.title}</HtmlSpan>
							{#if item.lane}<HtmlSpan class="layout-timeline__lane">{item.lane}</HtmlSpan>{/if}
						</HtmlLi>
					{/each}
				</HtmlUl>
			</HtmlDiv>
		{/each}
	{:else}
		{#each state.columns as column (column.lane)}
			<HtmlDiv class="layout-timeline__column">
				<HtmlStrong class="layout-timeline__column-title"
					>{column.lane} · {column.items.length}</HtmlStrong
				>
				{#each column.items as item (item.id)}
					<FrameworkBlock
						block={{
							id: item.id,
							title: item.title,
							hint: item.hint,
							value: state.period(item),
							tone: item.tone
						}}
					/>
				{/each}
			</HtmlDiv>
		{/each}
	{/if}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-timeline) {
				display: grid;
				gap: var(--space-3);
			}
			:where(.layout-timeline__range, .layout-timeline__period, .layout-timeline__lane) {
				color: var(--color-text-secondary);
				font-size: 0.8125em;
			}
			:where(.layout-timeline__rows, .layout-timeline__entries) {
				display: grid;
				gap: var(--space-2);
				margin: 0;
				padding: 0;
				list-style: none;
			}
			:where(.layout-timeline__row) {
				display: grid;
				grid-template-columns: minmax(8rem, 12rem) minmax(8rem, 1fr) minmax(6rem, max-content);
				gap: var(--space-3);
				align-items: center;
			}
			:where(.layout-timeline__track) {
				position: relative;
				height: 1.25rem;
				border-radius: var(--radius-1, 0.25rem);
				background: var(--color-background-secondary);
			}
			:where(.layout-timeline__bar) {
				position: absolute;
				top: 0;
				bottom: 0;
				left: var(--timeline-offset);
				width: max(var(--timeline-width), 0.375rem);
				border-radius: inherit;
				background: var(--color-primary-500);
			}
			:where(.layout-timeline__bar[data-tone='positive']) {
				background: var(--color-success-500);
			}
			:where(.layout-timeline__bar[data-tone='negative']) {
				background: var(--color-danger-500);
			}
			:where(.layout-timeline__bar[data-tone='neutral']) {
				background: var(--color-text-tertiary);
			}
			:where(.layout-timeline__month) {
				display: grid;
				gap: var(--space-2);
			}
			:where(.layout-timeline__month-title) {
				text-transform: capitalize;
			}
			:where(.layout-timeline__entry) {
				display: grid;
				grid-template-columns: minmax(8rem, 14rem) 1fr max-content;
				gap: var(--space-3);
				padding: var(--space-2) var(--space-3);
				border-left: 3px solid var(--color-primary-500);
				background: var(--color-background-secondary);
			}
			:where(.layout-timeline--kanban) {
				grid-auto-flow: column;
				grid-auto-columns: minmax(14rem, 1fr);
				overflow-x: auto;
			}
			:where(.layout-timeline__column) {
				display: grid;
				align-content: start;
				gap: var(--space-2);
				padding: var(--space-2);
				border-radius: var(--radius-2, 0.5rem);
				background: var(--color-background-secondary);
			}
			@media (max-width: 640px) {
				:where(.layout-timeline__row, .layout-timeline__entry) {
					grid-template-columns: minmax(0, 1fr);
					gap: var(--space-1);
				}
			}
		}
	}
</style>
