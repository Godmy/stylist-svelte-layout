import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutTimelineItem } from '$stylist/layout/type/object/timeline-layout-item';

/** Dated items as a gantt chart, a calendar grouped by month or kanban columns by lane. */
export interface RecipeTimelineLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	items: LayoutTimelineItem[];
	mode?: 'gantt' | 'calendar' | 'kanban';
	/** Order of kanban columns; lanes of the items in order of appearance when omitted. */
	lanes?: string[];
	/** Column for items without a lane. */
	defaultLane?: string;
	class?: string;
}
