import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
import type { RecipeFrameworkBlock } from '$stylist/layout/interface/recipe/framework-block';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import { TOKEN_FRAMEWORK_TONE } from '$stylist/layout/const/array/framework-tone';

/** One zone of an analytical framework: title, hint, entries and tone. */
export default {
	component: FrameworkBlock,
	title: 'FrameworkBlock',
	description: 'A zone of a framework: guiding hint, entries, optional metric and tone accent.',
	args: {
		block: {
			id: 'strengths',
			title: 'Strengths',
			hint: 'What do we do better than competitors?',
			items: ['Loyal community', 'Own production'],
			value: '2',
			tone: 'positive'
		},
		empty: 'Nothing yet'
	},
	controls: {
		block: {
			type: 'json',
			label: 'Block',
			description: 'id, title, hint, items, value, tone.',
			example: {
				id: '',
				title: '',
				hint: '',
				items: [''],
				value: '',
				tone: TOKEN_FRAMEWORK_TONE[0]
			}
		},
		empty: { type: 'text', label: 'Empty', description: 'Text for a block without items.' },
		class: { type: 'text', label: 'Class', description: 'Extra classes on the root element.' }
	},
	presets: {
		Empty: {
			block: { id: 'threats', title: 'Threats', hint: 'What could hurt us?', tone: 'negative' }
		},
		Accent: { block: { id: 'focus', title: 'Focus', items: ['One clear segment'], tone: 'accent' } }
	}
} satisfies ContractStory<RecipeFrameworkBlock>;
