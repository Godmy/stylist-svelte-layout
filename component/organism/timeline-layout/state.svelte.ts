import { resolveTimelineLayoutSpan } from '$stylist/layout/function/resolve/timeline-layout-span';
import { useFormat } from '$stylist/localization/function/hook/use-format';
import type { RecipeTimelineLayout } from '$stylist/layout/interface/recipe/timeline-layout';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/**
 * Views of TimelineLayout: gantt rows with bar positions over the whole date range, calendar
 * groups by month and kanban columns by lane. Dates are formatted for the locale in UTC, so an
 * ISO day never shifts with the viewer's time zone.
 */
export function createTimelineLayoutState(getProps: () => RecipeTimelineLayout) {
	const props = $derived(getProps());
	const format = useFormat();
	const sorted = $derived([...props.items].sort((a, b) => a.start.localeCompare(b.start)));
	const rangeStart = $derived(sorted[0]?.start ?? '');
	const rangeEnd = $derived(
		sorted.reduce(
			(last, item) => ((item.end ?? item.start) > last ? (item.end ?? item.start) : last),
			rangeStart
		)
	);
	const rows = $derived(
		sorted.map((item) => ({
			item,
			...resolveTimelineLayoutSpan(item.start, item.end, rangeStart, rangeEnd)
		}))
	);
	const months = $derived.by(() => {
		const groups: { key: string; items: LayoutTimelineItem[] }[] = [];
		for (const item of sorted) {
			const key = item.start.slice(0, 7);
			const last = groups.at(-1);
			if (last?.key === key) last.items.push(item);
			else groups.push({ key, items: [item] });
		}
		return groups;
	});
	const columns = $derived.by(() => {
		const fallback = props.defaultLane ?? '—';
		const names = [...(props.lanes ?? [])];
		for (const item of props.items)
			if (!names.includes(item.lane ?? fallback)) names.push(item.lane ?? fallback);
		return names.map((lane) => ({
			lane,
			items: sorted.filter((item) => (item.lane ?? fallback) === lane)
		}));
	});
	const restProps = $derived.by(() => {
		const {
			items: _items,
			mode: _mode,
			lanes: _lanes,
			defaultLane: _lane,
			class: _class,
			...rest
		} = props;
		return rest;
	});
	const day = (value: string) => {
		const time = Date.parse(value);
		return Number.isNaN(time) ? value : format.date(time, { dateStyle: 'medium', timeZone: 'UTC' });
	};
	return {
		get mode() {
			return props.mode ?? 'gantt';
		},
		get restProps() {
			return restProps;
		},
		get rows() {
			return rows;
		},
		get months() {
			return months;
		},
		get columns() {
			return columns;
		},
		get range() {
			return rangeStart ? `${day(rangeStart)} – ${day(rangeEnd)}` : '';
		},
		day,
		period(item: LayoutTimelineItem) {
			return item.end && item.end !== item.start
				? `${day(item.start)} – ${day(item.end)}`
				: day(item.start);
		},
		month(key: string) {
			const time = Date.parse(`${key}-01`);
			return Number.isNaN(time)
				? key
				: format.date(time, { month: 'long', year: 'numeric', timeZone: 'UTC' });
		}
	};
}

export default createTimelineLayoutState;
