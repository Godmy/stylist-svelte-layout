/**
 * Position of a dated bar inside a range, in percent: `offset` from the range start and `width`.
 * Dates are ISO `YYYY-MM-DD`; the end day is included, a missing end means one day. Invalid dates
 * give a zero-width bar at the start.
 */
export function resolveTimelineLayoutSpan(
	start: string,
	end: string | undefined,
	rangeStart: string,
	rangeEnd: string
): { offset: number; width: number } {
	const from = Date.parse(start);
	const to = Date.parse(end ?? start) + 86_400_000;
	const min = Date.parse(rangeStart);
	const max = Date.parse(rangeEnd) + 86_400_000;
	if ([from, to, min, max].some(Number.isNaN) || max <= min) return { offset: 0, width: 0 };
	const length = max - min;
	const left = Math.min(Math.max(from, min), max);
	const right = Math.min(Math.max(to, left), max);
	return {
		offset: Math.round(((left - min) / length) * 10000) / 100,
		width: Math.round(((right - left) / length) * 10000) / 100
	};
}
