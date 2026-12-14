import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
import type { RecipeRadialLayout } from '$stylist/layout/interface/recipe/radial-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Blocks around a centre: wheel, polygon or prism. */
export default {
	component: RadialLayout,
	title: 'RadialLayout',
	description: 'Wheel, polygon or prism of blocks around a centre; stacks in narrow containers.',
	args: {
		shape: 'wheel',
		centerTitle: 'Offer',
		centerHint: 'Marketing mix',
		blocks: [
			{ id: 'product', title: 'Product', items: ['Core feature'] },
			{ id: 'price', title: 'Price', items: ['Subscription'] },
			{ id: 'place', title: 'Place', items: ['Online store'] },
			{ id: 'promotion', title: 'Promotion', items: ['Content marketing'] }
		]
	},
	controls: {
		shape: { type: 'select', label: 'Shape', options: ['wheel', 'polygon', 'prism'] },
		centerTitle: { type: 'text', label: 'Centre title' },
		centerHint: { type: 'text', label: 'Centre hint' },
		empty: { type: 'text', label: 'Empty' },
		blocks: { type: 'json', label: 'Blocks', example: [{ id: '', title: '', items: [''] }] }
	},
	presets: {
		Prism: {
			shape: 'prism',
			centerTitle: 'Brand',
			centerHint: 'Identity prism',
			blocks: [
				'Physique',
				'Personality',
				'Culture',
				'Self-image',
				'Reflection',
				'Relationship'
			].map((title) => ({ id: title.toLowerCase(), title }))
		},
		Polygon: {
			shape: 'polygon',
			blocks: ['One', 'Two', 'Three', 'Four', 'Five'].map((title) => ({ id: title, title }))
		}
	}
} satisfies ContractStory<RecipeRadialLayout>;
