import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
import type { RecipeScaleLayout } from '$stylist/layout/interface/recipe/scale-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Rated criteria with meters and an average. */
export default {
	component: ScaleLayout,
	title: 'ScaleLayout',
	description: 'Each criterion is a native meter on its scale; the summary row shows the average.',
	args: {
		max: 5,
		summaryLabel: 'Average',
		items: [
			{ id: 'rivalry', label: 'Rivalry', value: 4, hint: 'Many similar offers' },
			{ id: 'entrants', label: 'New entrants', value: 2 },
			{ id: 'buyers', label: 'Buyer power', value: 3 },
			{ id: 'audit', label: 'Audit score', value: 7, max: 10 }
		]
	},
	controls: {
		max: { type: 'range', label: 'Scale top', min: 3, max: 10, step: 1 },
		summaryLabel: { type: 'text', label: 'Summary label' },
		items: { type: 'json', label: 'Items', example: [{ id: '', label: '', value: 0 }] }
	},
	presets: {
		'No summary': { summaryLabel: undefined },
		'Ten-point scale': { max: 10 }
	}
} satisfies ContractStory<RecipeScaleLayout>;
