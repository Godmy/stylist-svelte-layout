import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** Blocks around a centre: a wheel (brand wheel, marketing mix), a polygon or a prism (identity prism). */
export interface RecipeRadialLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	/** Blocks clockwise from the top. */
	blocks: LayoutFrameworkBlock[];
	/** `wheel` draws a circle with spokes, `polygon` joins the blocks, `prism` adds its two axes. */
	shape?: 'wheel' | 'polygon' | 'prism';
	/** Title of the centre when no `center` snippet is given. */
	centerTitle?: string;
	/** Note under the centre title. */
	centerHint?: string;
	/** Custom centre content. */
	center?: Snippet;
	empty?: string;
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
