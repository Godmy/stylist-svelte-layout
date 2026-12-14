import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** Tiered levels (brand pyramid, Bloom's taxonomy, product ladder) from the narrow top down. */
export interface RecipePyramidLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLOListElement>, 'children'>]
> {
	/** Tiers from the top. */
	blocks: LayoutFrameworkBlock[];
	/** `up` (default) widens downwards; `down` is inverted and narrows downwards. */
	direction?: 'up' | 'down';
	empty?: string;
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
