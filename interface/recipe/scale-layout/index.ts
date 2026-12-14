import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/** Rated criteria on a common scale (force intensity, audit scores) with a summary row. */
export interface RecipeScaleLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	items: LayoutFrameworkScore[];
	/** Top of the scale; 5 by default. */
	max?: number;
	/** Caption of the summary row; the row is hidden when omitted. */
	summaryLabel?: string;
	class?: string;
}
