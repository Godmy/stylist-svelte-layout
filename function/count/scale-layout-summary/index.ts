import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/**
 * Totals of rated criteria: the sum of values clamped to each scale, the sum of scale tops, the
 * share of the maximum (0–1) and the average of values normalised to `max`.
 */
export function countScaleLayoutSummary(
	items: readonly LayoutFrameworkScore[],
	max = 5
): { total: number; maximum: number; ratio: number; average: number } {
	let total = 0;
	let maximum = 0;
	let normalised = 0;
	for (const item of items) {
		const top = item.max ?? max;
		if (!(top > 0)) continue;
		const value = Math.min(Math.max(item.value, 0), top);
		total += value;
		maximum += top;
		normalised += (value / top) * max;
	}
	const counted = items.filter((item) => (item.max ?? max) > 0).length;
	return {
		total,
		maximum,
		ratio: maximum > 0 ? total / maximum : 0,
		average: counted > 0 ? Math.round((normalised / counted) * 10) / 10 : 0
	};
}
