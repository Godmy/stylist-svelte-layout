import StoryComponent from '$stylist/layout/component/molecule/page-header/index.svelte';
import type { RecipePageHeader } from '$stylist/layout/interface/recipe/page-header';
import type { ContractStory } from '$stylist/html/interface/contract/story';

export default {
	component: StoryComponent,
	title: 'PageHeader',
	description: 'Page-level heading block with breadcrumbs and actions.',
	args: {
		title: 'Project settings',
		description: 'Manage team access, integrations, and billing.',
		withActions: true,
		breadcrumbs: [
			{ label: 'Home', href: '/' },
			{ label: 'Workspace', href: '/workspace' },
			{ label: 'Settings' }
		]
	},
	controls: {
		title: { type: 'text' },
		description: { type: 'text' },
		withActions: { type: 'boolean' }
	}
} satisfies ContractStory<
	RecipePageHeader & { title?: string; description?: string; withActions?: boolean }
>;
