import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** A linear sequence of steps (AIDA, STP) or a narrowing funnel. */
export interface RecipeFlowLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLOListElement>, 'children'>]
> {
	/** Steps in order. */
	blocks: LayoutFrameworkBlock[];
	/** `sequence` (default) joins steps with arrows; `funnel` stacks narrowing stages. */
	variant?: 'sequence' | 'funnel';
	/** Direction of a sequence; a funnel is always a column. */
	direction?: 'row' | 'column';
	empty?: string;
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
