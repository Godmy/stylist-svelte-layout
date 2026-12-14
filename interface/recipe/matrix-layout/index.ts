import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** N×M grid of framework blocks (SWOT, BCG, Ansoff) with optional row/column labels and axes. */
export interface RecipeMatrixLayout extends ComputeIntersectAll<
	[Omit<LayoutHTMLAttributes<HTMLDivElement>, 'children'>]
> {
	/** Blocks filled row by row. */
	blocks: LayoutFrameworkBlock[];
	/** Cells in a row; 2 by default. */
	columns?: number;
	/** Captions over the columns. */
	columnLabels?: string[];
	/** Captions before the rows. */
	rowLabels?: string[];
	/** Name of the horizontal axis, under the grid. */
	xAxis?: string;
	/** Name of the vertical axis, beside the grid. */
	yAxis?: string;
	/** Text for blocks without items. */
	empty?: string;
	/** Custom block rendering; FrameworkBlock when omitted. */
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
