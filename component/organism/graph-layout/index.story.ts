import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
import type { RecipeGraphLayout } from '$stylist/layout/interface/recipe/graph-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Branching scenario with conditions and delays. */
export default {
	component: GraphLayout,
	title: 'GraphLayout',
	description:
		'Blocks in columns by depth; each lists its transitions with a condition and a delay.',
	args: {
		blocks: [
			{ id: 'welcome', title: 'Welcome email' },
			{ id: 'case', title: 'Case study' },
			{ id: 'reminder', title: 'Reminder' },
			{ id: 'offer', title: 'Offer', tone: 'accent' }
		],
		links: [
			{ from: 'welcome', to: 'case', condition: 'opened', delay: '1 day' },
			{ from: 'welcome', to: 'reminder', condition: 'not opened', delay: '2 days' },
			{ from: 'case', to: 'offer', delay: '3 days' },
			{ from: 'reminder', to: 'offer', condition: 'clicked' }
		]
	},
	controls: {
		blocks: { type: 'json', label: 'Blocks', example: [{ id: '', title: '' }] },
		links: {
			type: 'json',
			label: 'Links',
			example: [{ from: '', to: '', condition: '', delay: '' }]
		},
		empty: { type: 'text', label: 'Empty' }
	},
	presets: {
		Cycle: {
			blocks: [
				{ id: 'a', title: 'Ask' },
				{ id: 'b', title: 'Answer' }
			],
			links: [
				{ from: 'a', to: 'b' },
				{ from: 'b', to: 'a', condition: 'unclear' }
			]
		}
	}
} satisfies ContractStory<RecipeGraphLayout>;
