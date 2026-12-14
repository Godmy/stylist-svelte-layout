import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
import type { RecipeMatrixLayout } from '$stylist/layout/interface/recipe/matrix-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** N×M grid of framework blocks with row/column captions and axes. */
export default {
	component: MatrixLayout,
	title: 'MatrixLayout',
	description:
		'2×2 or N×M matrix: SWOT, BCG, Ansoff. Collapses to one column in narrow containers.',
	args: {
		columns: 2,
		columnLabels: ['Helpful', 'Harmful'],
		rowLabels: ['Internal', 'External'],
		empty: 'Nothing yet',
		blocks: [
			{ id: 's', title: 'Strengths', items: ['Strong brand'], tone: 'positive' },
			{ id: 'w', title: 'Weaknesses', items: ['Small team'], tone: 'negative' },
			{ id: 'o', title: 'Opportunities', items: ['New market'], tone: 'positive' },
			{ id: 't', title: 'Threats', tone: 'negative' }
		]
	},
	controls: {
		columns: { type: 'range', label: 'Columns', min: 1, max: 4, step: 1 },
		columnLabels: { type: 'json', label: 'Column labels', example: [''] },
		rowLabels: { type: 'json', label: 'Row labels', example: [''] },
		xAxis: { type: 'text', label: 'X axis' },
		yAxis: { type: 'text', label: 'Y axis' },
		empty: { type: 'text', label: 'Empty' },
		blocks: { type: 'json', label: 'Blocks', example: [{ id: '', title: '', items: [''] }] }
	},
	presets: {
		'With axes': {
			columnLabels: undefined,
			rowLabels: undefined,
			xAxis: 'Relative market share',
			yAxis: 'Market growth',
			blocks: [
				{ id: 'question', title: 'Question marks' },
				{ id: 'star', title: 'Stars', tone: 'accent' },
				{ id: 'dog', title: 'Dogs', tone: 'negative' },
				{ id: 'cow', title: 'Cash cows', tone: 'positive' }
			]
		},
		'3×2': {
			columns: 3,
			columnLabels: undefined,
			rowLabels: undefined,
			blocks: ['Political', 'Economic', 'Social', 'Technological', 'Legal', 'Environmental'].map(
				(title) => ({ id: title.toLowerCase(), title })
			)
		}
	}
} satisfies ContractStory<RecipeMatrixLayout>;
