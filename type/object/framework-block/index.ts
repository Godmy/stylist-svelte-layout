import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';

/**
 * A block of an analytical framework: a titled zone with a guiding hint and its entries.
 * Every framework layout (matrix, radial, pyramid, canvas, flow, graph) arranges these blocks.
 */
export type LayoutFrameworkBlock = {
	/** Stable key; a CanvasLayout area name. */
	id: string;
	title: string;
	/** Guiding question or description of what belongs in the block. */
	hint?: string;
	/** Entries written into the block. */
	items?: string[];
	/** Short metric or badge next to the title, for example `40%` or `4/5`. */
	value?: string;
	tone?: LayoutFrameworkTone;
};
