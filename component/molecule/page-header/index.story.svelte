<script lang="ts">
	// Render of index.story.ts: preserves the example's snippets, callbacks or coordinated state.
	let args: RecipePageHeader & { title?: string; description?: string; withActions?: boolean } =
		$props();
	import type { RecipePageHeader } from '$stylist/layout/interface/recipe/page-header';

	import PageHeader from '$stylist/layout/component/molecule/page-header/index.svelte';

	const breadcrumbs = [
		{ label: 'Home', href: '/' },
		{ label: 'Workspace', href: '/workspace' },
		{ label: 'Settings' }
	];

	const values = $derived({
		title: 'Project settings',
		description: 'Manage team access, integrations, and billing.',
		withActions: true,
		...args
	});
</script>

{#snippet preview()}
	<PageHeader {...args} title={values.title} description={values.description} {breadcrumbs}>
		{#snippet actions()}
			{#if values.withActions}
				<button class="_c1">Export</button>
			{/if}
		{/snippet}
	</PageHeader>
{/snippet}
{@render preview()}

<style>
	._c1 {
		border-radius: 0.375rem;
		border-width: 1px;
		border-style: solid;
		border-color: var(--color-border-primary);
		padding-left: 0.75rem;
		padding-right: 0.75rem;
		padding-top: 0.375rem;
		padding-bottom: 0.375rem;
		font-size: 0.875rem;
		line-height: 1.25rem;
	}
</style>
