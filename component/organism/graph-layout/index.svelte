<script lang="ts">
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import createGraphLayoutState from '$stylist/layout/component/organism/graph-layout/state.svelte';
	import type { RecipeGraphLayout } from '$stylist/layout/interface/recipe/graph-layout';

	let { blocks, links, empty, block, class: className = '', ...rest }: RecipeGraphLayout = $props();

	const state = createGraphLayoutState(() => ({ blocks, links }));
</script>

<HtmlDiv
	{...rest}
	class={['layout-graph', className].filter(Boolean).join(' ')}
	style="--graph-levels: {state.levels.length}"
>
	{#each state.levels as level, levelIndex (levelIndex)}
		<HtmlDiv class="layout-graph__level">
			{#each level as item (item.id)}
				<HtmlDiv class="layout-graph__node">
					{#if block}
						{@render block(item, state.indexOf(item.id))}
					{:else}
						<FrameworkBlock block={item} {empty}>
							{#if state.transitions(item.id).length}
								<HtmlUl class="layout-graph__links">
									{#each state.transitions(item.id) as link, index (index)}
										<HtmlLi class="layout-graph__link" data-target={link.to}>
											<HtmlSpan class="layout-graph__target">→ {link.title}</HtmlSpan>
											{#if link.condition}
												<HtmlSpan class="layout-graph__condition">{link.condition}</HtmlSpan>
											{/if}
											{#if link.delay}
												<HtmlSpan class="layout-graph__delay">⏱ {link.delay}</HtmlSpan>
											{/if}
										</HtmlLi>
									{/each}
								</HtmlUl>
							{/if}
						</FrameworkBlock>
					{/if}
				</HtmlDiv>
			{/each}
		</HtmlDiv>
	{/each}
</HtmlDiv>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-graph) {
				display: grid;
				grid-auto-flow: column;
				grid-auto-columns: minmax(14rem, 1fr);
				gap: calc(var(--space-6) * var(--density-scale, 1));
				overflow-x: auto;
				padding-bottom: var(--space-2);
			}
			:where(.layout-graph__level) {
				display: grid;
				align-content: start;
				gap: calc(var(--space-3) * var(--density-scale, 1));
			}
			:where(.layout-graph__links) {
				display: grid;
				gap: var(--space-1-5, 0.375rem);
				margin: var(--space-1) 0 0;
				padding: var(--space-2) 0 0;
				border-top: 1px dashed var(--color-border-primary);
				list-style: none;
			}
			:where(.layout-graph__link) {
				display: flex;
				flex-wrap: wrap;
				gap: var(--space-1) var(--space-2);
				font-size: 0.875em;
			}
			:where(.layout-graph__target) {
				font-weight: var(--font-weight-semibold, 600);
			}
			:where(.layout-graph__condition, .layout-graph__delay) {
				padding: 0 var(--space-1-5, 0.375rem);
				border-radius: var(--radius-1, 0.25rem);
				background: var(--color-background-secondary);
				color: var(--color-text-secondary);
			}
		}
	}
</style>
