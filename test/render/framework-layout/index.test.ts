import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, within } from '@testing-library/svelte';
import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
import CanvasLayout from '$stylist/layout/component/organism/canvas-layout/index.svelte';
import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';

afterEach(cleanup);

const blocks = [
	{ id: 'a', title: 'Alpha', items: ['one', 'two'], tone: 'positive' as const },
	{ id: 'b', title: 'Beta' },
	{ id: 'c', title: 'Gamma', value: '40%' }
];

describe('framework layouts', () => {
	it('renders a matrix with labels, items and the empty text', () => {
		const view = render(MatrixLayout, {
			blocks,
			columnLabels: ['Helpful', 'Harmful'],
			rowLabels: ['Internal', 'External'],
			xAxis: 'Share',
			empty: 'Nothing yet',
			'aria-label': 'Matrix'
		});
		const root = view.getByLabelText('Matrix');
		expect(root.textContent).toContain('Helpful');
		expect(root.textContent).toContain('External');
		expect(root.textContent).toContain('Share');
		expect(
			within(root)
				.getAllByRole('listitem')
				.map((item) => item.textContent)
		).toEqual(['one', 'two']);
		expect(root.textContent).toContain('Nothing yet');
		expect(root.querySelector('[data-block="a"]')?.getAttribute('data-tone')).toBe('positive');
		expect(root.querySelectorAll('.layout-matrix__cell')).toHaveLength(3);
	});

	it('places radial blocks around a centre and draws the prism axes', () => {
		const view = render(RadialLayout, { blocks, shape: 'prism', centerTitle: 'Brand' });
		expect(view.container.textContent).toContain('Brand');
		const items = view.container.querySelectorAll<HTMLElement>('.layout-radial__item');
		expect(items).toHaveLength(3);
		expect(items[0].getAttribute('style')).toContain('--radial-y: 14%');
		expect(view.container.querySelector('polygon')).not.toBeNull();
		expect(view.container.querySelectorAll('line')).toHaveLength(2);
	});

	it('numbers pyramid tiers and flow steps as ordered lists', () => {
		const pyramid = render(PyramidLayout, { blocks, direction: 'down' });
		expect(pyramid.container.querySelector('ol.layout-pyramid--down')).not.toBeNull();
		expect(
			pyramid.container.querySelectorAll('.layout-pyramid__tier')[2].getAttribute('style')
		).toContain('--pyramid-tier: 2');
		cleanup();
		const flow = render(FlowLayout, { blocks, variant: 'funnel' });
		expect(flow.container.querySelector('ol.layout-flow--funnel')).not.toBeNull();
		expect(flow.container.textContent).toContain('40%');
	});

	it('assigns canvas zones to their areas', () => {
		const view = render(CanvasLayout, { blocks, areas: ['a b', 'c c'] });
		const root = view.container.querySelector<HTMLElement>('.layout-canvas');
		expect(root?.getAttribute('style')).toContain('--canvas-areas: "a b" "c c"');
		expect(root?.getAttribute('style')).toContain('--canvas-columns: 2');
		expect(
			view.container.querySelectorAll('.layout-canvas__zone')[2].getAttribute('style')
		).toContain('grid-area: c');
	});

	it('lists graph transitions with conditions and delays', () => {
		const view = render(GraphLayout, {
			blocks,
			links: [
				{ from: 'a', to: 'b', condition: 'opened', delay: '1 day' },
				{ from: 'b', to: 'c' }
			]
		});
		const levels = view.container.querySelectorAll('.layout-graph__level');
		expect(levels).toHaveLength(3);
		const link = view.container.querySelector('[data-target="b"]');
		expect(link?.textContent).toContain('Beta');
		expect(link?.textContent).toContain('opened');
		expect(link?.textContent).toContain('1 day');
	});

	it('renders card fields as a definition list', () => {
		const view = render(CardsLayout, {
			cards: [
				{
					id: 'p',
					title: 'Persona',
					fields: [
						{ label: 'Goals', value: ['Grow'] },
						{ label: 'Pains', value: '' }
					]
				}
			],
			empty: 'n/a'
		});
		expect(view.getByText('Goals').tagName).toBe('DT');
		expect(view.getByText('Grow').tagName).toBe('LI');
		expect(view.getByText('n/a')).not.toBeNull();
	});

	it('shows scores as meters with an average', () => {
		const view = render(ScaleLayout, {
			items: [
				{ id: 'a', label: 'Rivalry', value: 4 },
				{ id: 'b', label: 'Buyers', value: 2 }
			],
			summaryLabel: 'Average'
		});
		const meters = view.container.querySelectorAll('meter');
		expect(meters).toHaveLength(3);
		expect(meters[0].getAttribute('aria-labelledby')).toBe('layout-scale-a');
		expect(view.container.textContent).toContain('3 / 5');
	});

	it('switches timeline modes', () => {
		const items = [
			{ id: 'x', title: 'Brief', start: '2027-01-01', end: '2027-01-05', lane: 'Done' },
			{ id: 'y', title: 'Launch', start: '2027-02-10', lane: 'Plan' }
		];
		const gantt = render(TimelineLayout, { items, mode: 'gantt' });
		expect(
			gantt.container.querySelectorAll('.layout-timeline__bar')[0].getAttribute('style')
		).toContain('--timeline-offset: 0%');
		cleanup();
		const calendar = render(TimelineLayout, { items, mode: 'calendar' });
		expect(calendar.container.querySelectorAll('.layout-timeline__month')).toHaveLength(2);
		cleanup();
		const kanban = render(TimelineLayout, { items, mode: 'kanban', lanes: ['Plan', 'Done'] });
		const titles = [...kanban.container.querySelectorAll('.layout-timeline__column-title')].map(
			(title) => title.textContent
		);
		expect(titles).toEqual(['Plan · 1', 'Done · 1']);
	});
});
