import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
import type { RecipePyramidLayout } from '$stylist/layout/interface/recipe/pyramid-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Tiered levels from a narrow top to a wide base. */
export default {
	component: PyramidLayout,
	title: 'PyramidLayout',
	description: 'Tiers widen downwards (or narrow when inverted): brand pyramid, learning levels.',
	args: {
		direction: 'up',
		blocks: [
			{ id: 'resonance', title: 'Resonance', hint: 'Loyalty and engagement', tone: 'accent' },
			{ id: 'response', title: 'Judgements · Feelings' },
			{ id: 'meaning', title: 'Performance · Imagery' },
			{ id: 'identity', title: 'Salience', hint: 'Who are you?' }
		]
	},
	controls: {
		direction: { type: 'select', label: 'Direction', options: ['up', 'down'] },
		empty: { type: 'text', label: 'Empty' },
		blocks: { type: 'json', label: 'Tiers', example: [{ id: '', title: '', hint: '' }] }
	},
	presets: {
		Inverted: { direction: 'down' }
	}
} satisfies ContractStory<RecipePyramidLayout>;
