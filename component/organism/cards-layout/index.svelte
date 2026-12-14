<script lang="ts">
	import HtmlArticle from '$stylist/html/component/organism/article/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlSpan from '$stylist/html/component/atom/span/index.svelte';
	import HtmlDl from '$stylist/html/component/molecule/dl/index.svelte';
	import HtmlDt from '$stylist/html/component/organism/dt/index.svelte';
	import HtmlDd from '$stylist/html/component/organism/dd/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import Grid from '$stylist/layout/component/molecule/grid/index.svelte';
	import type { RecipeCardsLayout } from '$stylist/layout/interface/recipe/cards-layout';

	let {
		cards,
		columns = 3,
		empty,
		card,
		class: className = '',
		...rest
	}: RecipeCardsLayout = $props();
</script>

<Grid
	{...rest}
	cols={columns}
	gap="3"
	class={['layout-cards', className].filter(Boolean).join(' ')}
>
	{#each cards as item, index (item.id)}
		{#if card}
			{@render card(item, index)}
		{:else}
			<HtmlArticle class="layout-cards__card" data-tone={item.tone ?? 'neutral'}>
				<HtmlStrong class="layout-cards__title">{item.title}</HtmlStrong>
				{#if item.subtitle}<HtmlSpan class="layout-cards__subtitle">{item.subtitle}</HtmlSpan>{/if}
				<HtmlDl class="layout-cards__fields">
					{#each item.fields as field, fieldIndex (fieldIndex)}
						<HtmlDt class="layout-cards__label">{field.label}</HtmlDt>
						<HtmlDd class="layout-cards__value">
							{#if Array.isArray(field.value) && field.value.length}
								<HtmlUl class="layout-cards__list">
									{#each field.value as entry, entryIndex (entryIndex)}
										<HtmlLi>{entry}</HtmlLi>
									{/each}
								</HtmlUl>
							{:else if typeof field.value === 'string' && field.value}
								{field.value}
							{:else}
								<HtmlSpan class="layout-cards__empty">{empty ?? '—'}</HtmlSpan>
							{/if}
						</HtmlDd>
					{/each}
				</HtmlDl>
			</HtmlArticle>
		{/if}
	{/each}
</Grid>

<style>
	@layer html, typography, svg, mathml, layout, theme, localization;
	@layer layout {
		:global {
			:where(.layout-cards__card) {
				--cards-accent: var(--color-border-primary);
				display: grid;
				align-content: start;
				gap: var(--space-2);
				padding: calc(var(--space-4) * var(--density-scale, 1));
				border: 1px solid var(--color-border-primary);
				border-top: 3px solid var(--cards-accent);
				border-radius: var(--radius-2, 0.5rem);
				background: var(--color-background-primary);
			}
			:where(.layout-cards__card[data-tone='positive']) {
				--cards-accent: var(--color-success-500);
			}
			:where(.layout-cards__card[data-tone='negative']) {
				--cards-accent: var(--color-danger-500);
			}
			:where(.layout-cards__card[data-tone='accent']) {
				--cards-accent: var(--color-primary-500);
			}
			:where(.layout-cards__subtitle) {
				color: var(--color-text-secondary);
				font-size: 0.875em;
			}
			:where(.layout-cards__fields) {
				display: grid;
				gap: var(--space-1);
				margin: 0;
			}
			:where(.layout-cards__label) {
				margin-top: var(--space-2);
				color: var(--color-text-secondary);
				font-size: 0.75em;
				font-weight: var(--font-weight-semibold, 600);
				text-transform: uppercase;
				letter-spacing: 0.04em;
			}
			:where(.layout-cards__value) {
				margin: 0;
			}
			:where(.layout-cards__list) {
				margin: 0;
				padding-left: 1.1em;
			}
			:where(.layout-cards__empty) {
				color: var(--color-text-tertiary);
			}
		}
	}
</style>
