import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
import type { RecipeFlowLayout } from '$stylist/layout/interface/recipe/flow-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Linear sequence with arrows or a narrowing funnel. */
export default {
	component: FlowLayout,
	title: 'FlowLayout',
	description: 'Steps joined by arrows in a row or column, or funnel stages that narrow.',
	args: {
		variant: 'sequence',
		direction: 'row',
		blocks: [
			{ id: 'attention', title: 'Attention', hint: 'Stop the scroll' },
			{ id: 'interest', title: 'Interest', hint: 'Show the problem' },
			{ id: 'desire', title: 'Desire', hint: 'Show the result' },
			{ id: 'action', title: 'Action', hint: 'One clear call', tone: 'accent' }
		]
	},
	controls: {
		variant: { type: 'select', label: 'Variant', options: ['sequence', 'funnel'] },
		direction: { type: 'select', label: 'Direction', options: ['row', 'column'] },
		empty: { type: 'text', label: 'Empty' },
		blocks: { type: 'json', label: 'Steps', example: [{ id: '', title: '', value: '' }] }
	},
	presets: {
		Column: { direction: 'column' },
		Funnel: {
			variant: 'funnel',
			blocks: [
				{ id: 'visit', title: 'Visitors', value: '10 000' },
				{ id: 'lead', title: 'Leads', value: '1 200' },
				{ id: 'trial', title: 'Trials', value: '300' },
				{ id: 'paid', title: 'Customers', value: '90', tone: 'positive' }
			]
		}
	}
} satisfies ContractStory<RecipeFlowLayout>;
