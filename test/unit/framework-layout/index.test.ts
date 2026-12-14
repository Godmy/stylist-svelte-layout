import { describe, expect, it } from 'vitest';
import { resolveRadialLayoutPoints } from '$stylist/layout/function/resolve/radial-layout-points';
import { serializeRadialLayoutPolygon } from '$stylist/layout/function/serialize/radial-layout-polygon';
import { transformMatrixLayoutRows } from '$stylist/layout/function/transform/matrix-layout-rows';
import { serializeCanvasLayoutAreas } from '$stylist/layout/function/serialize/canvas-layout-areas';
import { resolveGraphLayoutLevels } from '$stylist/layout/function/resolve/graph-layout-levels';
import { countScaleLayoutSummary } from '$stylist/layout/function/count/scale-layout-summary';
import { resolveTimelineLayoutSpan } from '$stylist/layout/function/resolve/timeline-layout-span';

const block = (id: string) => ({ id, title: id.toUpperCase() });

describe('framework layout functions', () => {
	it('spreads radial points clockwise from the top', () => {
		const points = resolveRadialLayoutPoints(4, 40);
		expect(points).toEqual([
			{ x: 50, y: 10 },
			{ x: 90, y: 50 },
			{ x: 50, y: 90 },
			{ x: 10, y: 50 }
		]);
		expect(serializeRadialLayoutPolygon(points)).toBe('50,10 90,50 50,90 10,50');
		expect(resolveRadialLayoutPoints(0)).toEqual([]);
	});

	it('splits matrix rows and guards the column count', () => {
		expect(transformMatrixLayoutRows([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
		expect(transformMatrixLayoutRows([1, 2], 0)).toEqual([[1], [2]]);
	});

	it('serializes canvas areas and blanks invalid names', () => {
		expect(serializeCanvasLayoutAreas(['a  b', 'c 1x'])).toBe('"a b" "c ."');
	});

	it('orders a graph by depth and keeps cycle-only blocks', () => {
		const levels = resolveGraphLayoutLevels(
			[block('a'), block('b'), block('c'), block('x'), block('y')],
			[
				{ from: 'a', to: 'b' },
				{ from: 'a', to: 'c' },
				{ from: 'b', to: 'c' },
				{ from: 'x', to: 'y' },
				{ from: 'y', to: 'x' },
				{ from: 'a', to: 'missing' }
			]
		);
		expect(levels.map((level) => level.map((item) => item.id))).toEqual([
			['a'],
			['b', 'c'],
			['x', 'y']
		]);
	});

	it('sums scores clamped to their scales', () => {
		const summary = countScaleLayoutSummary(
			[
				{ id: 'a', label: 'A', value: 4 },
				{ id: 'b', label: 'B', value: 12, max: 10 },
				{ id: 'c', label: 'C', value: -1 }
			],
			5
		);
		expect(summary).toEqual({ total: 14, maximum: 20, ratio: 0.7, average: 3 });
		expect(countScaleLayoutSummary([]).average).toBe(0);
	});

	it('positions timeline spans inside the range with inclusive end days', () => {
		expect(
			resolveTimelineLayoutSpan('2027-01-01', '2027-01-05', '2027-01-01', '2027-01-10')
		).toEqual({
			offset: 0,
			width: 50
		});
		expect(resolveTimelineLayoutSpan('2027-01-10', undefined, '2027-01-01', '2027-01-10')).toEqual({
			offset: 90,
			width: 10
		});
		expect(resolveTimelineLayoutSpan('bad', undefined, '2027-01-01', '2027-01-10')).toEqual({
			offset: 0,
			width: 0
		});
	});
});
