import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
import type { RecipeCardsLayout } from '$stylist/layout/interface/recipe/cards-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Structured cards with labelled fields in a responsive grid. */
export default {
	component: CardsLayout,
	title: 'CardsLayout',
	description: 'Cards of labelled fields; list fields render as bullets, empty fields show a dash.',
	args: {
		columns: 2,
		cards: [
			{
				id: 'anna',
				title: 'Anna, 34',
				subtitle: 'Marketing lead',
				fields: [
					{ label: 'Goals', value: ['Prove ROI', 'Grow the team'] },
					{ label: 'Pains', value: 'Reports take a day' },
					{ label: 'Channels', value: [] }
				],
				tone: 'accent'
			},
			{
				id: 'oleg',
				title: 'Oleg, 45',
				subtitle: 'Founder',
				fields: [
					{ label: 'Goals', value: 'Profitability' },
					{ label: 'Pains', value: ['Cash gaps'] }
				]
			}
		]
	},
	controls: {
		columns: { type: 'range', label: 'Columns', min: 1, max: 4, step: 1 },
		empty: { type: 'text', label: 'Empty' },
		cards: {
			type: 'json',
			label: 'Cards',
			example: [{ id: '', title: '', fields: [{ label: '', value: '' }] }]
		}
	},
	presets: {
		Single: { columns: 1 }
	}
} satisfies ContractStory<RecipeCardsLayout>;
