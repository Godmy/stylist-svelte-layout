import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** Free zones on a named grid (Business Model Canvas, Lean Canvas, Value Proposition Canvas). */
export interface RecipeCanvasLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	/** Zones; each `id` is the area it fills. */
	blocks: LayoutFrameworkBlock[];
	/** Rows of space-separated block ids, as in `grid-template-areas`; repeat an id to span cells. */
	areas: string[];
	empty?: string;
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
