import CanvasLayout from '$stylist/layout/component/organism/canvas-layout/index.svelte';
import type { RecipeCanvasLayout } from '$stylist/layout/interface/recipe/canvas-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Named zones on a grid, as in a business model canvas. */
export default {
	component: CanvasLayout,
	title: 'CanvasLayout',
	description:
		'Zones placed by grid-template-areas; a repeated id spans cells. One column on phones.',
	args: {
		areas: [
			'problem solution uvp advantage segments',
			'problem metrics uvp channels segments',
			'costs costs revenue revenue revenue'
		],
		blocks: [
			{ id: 'problem', title: 'Problem', items: ['Manual reporting'] },
			{ id: 'solution', title: 'Solution' },
			{ id: 'metrics', title: 'Key metrics' },
			{ id: 'uvp', title: 'Unique value proposition', tone: 'accent' },
			{ id: 'advantage', title: 'Unfair advantage' },
			{ id: 'channels', title: 'Channels' },
			{ id: 'segments', title: 'Customer segments' },
			{ id: 'costs', title: 'Cost structure' },
			{ id: 'revenue', title: 'Revenue streams' }
		]
	},
	controls: {
		areas: {
			type: 'json',
			label: 'Areas',
			description: 'Rows of block ids.',
			example: ['a b', 'c d']
		},
		empty: { type: 'text', label: 'Empty' },
		blocks: { type: 'json', label: 'Blocks', example: [{ id: '', title: '' }] }
	},
	presets: {
		'Two by two': {
			areas: ['a b', 'c c'],
			blocks: [
				{ id: 'a', title: 'A' },
				{ id: 'b', title: 'B' },
				{ id: 'c', title: 'C spans two cells' }
			]
		}
	}
} satisfies ContractStory<RecipeCanvasLayout>;
