import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkCard } from '$stylist/layout/type/object/framework-card';

/** Structured cards with labelled fields (buyer persona, job story, media brief) in a responsive grid. */
export interface RecipeCardsLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	cards: LayoutFrameworkCard[];
	/** Columns at the widest breakpoint; 3 by default. */
	columns?: number;
	/** Text for fields without a value. */
	empty?: string;
	/** Custom card rendering. */
	card?: Snippet<[LayoutFrameworkCard, number]>;
	class?: string;
}
