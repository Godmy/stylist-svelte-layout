import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkLink } from '$stylist/layout/type/object/framework-link';

/** A branching scenario: blocks in columns by depth, each listing its transitions with conditions and delays. */
export interface RecipeGraphLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	blocks: LayoutFrameworkBlock[];
	links: LayoutFrameworkLink[];
	empty?: string;
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
