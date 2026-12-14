import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
import type { RecipeTimelineLayout } from '$stylist/layout/interface/recipe/timeline-layout';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Dated items as gantt, calendar or kanban. */
export default {
	component: TimelineLayout,
	title: 'TimelineLayout',
	description: 'Gantt bars over the date range, a calendar by month or kanban columns by lane.',
	args: {
		mode: 'gantt',
		lanes: ['Plan', 'In progress', 'Done'],
		items: [
			{
				id: 'brief',
				title: 'Brief',
				start: '2027-01-11',
				end: '2027-01-15',
				lane: 'Done',
				tone: 'positive'
			},
			{
				id: 'creative',
				title: 'Creative',
				start: '2027-01-18',
				end: '2027-02-05',
				lane: 'In progress'
			},
			{ id: 'launch', title: 'Launch', start: '2027-02-08', lane: 'Plan', tone: 'accent' },
			{ id: 'report', title: 'Report', start: '2027-03-01', end: '2027-03-03', lane: 'Plan' }
		]
	},
	controls: {
		mode: { type: 'select', label: 'Mode', options: ['gantt', 'calendar', 'kanban'] },
		lanes: { type: 'json', label: 'Lanes', example: [''] },
		defaultLane: { type: 'text', label: 'Default lane' },
		items: {
			type: 'json',
			label: 'Items',
			example: [{ id: '', title: '', start: '2027-01-01', end: '2027-01-02', lane: '' }]
		}
	},
	presets: {
		Calendar: { mode: 'calendar' },
		Kanban: { mode: 'kanban' }
	}
} satisfies ContractStory<RecipeTimelineLayout>;
