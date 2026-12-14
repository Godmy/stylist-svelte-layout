import type { Snippet } from 'svelte';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

export interface RecipeFrameworkBlock {
	block: LayoutFrameworkBlock;
	/** Text shown when the block has no items; nothing is shown when omitted. */
	empty?: string;
	/** Extra content under the items. */
	children?: Snippet;
	class?: string;
}
