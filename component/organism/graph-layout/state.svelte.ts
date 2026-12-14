import { resolveGraphLayoutLevels } from '$stylist/layout/function/resolve/graph-layout-levels';
import type { RecipeGraphLayout } from '$stylist/layout/interface/recipe/graph-layout';

/** Columns of the scenario and the outgoing transitions of every block, with target titles. */
export function createGraphLayoutState(
	getProps: () => Pick<RecipeGraphLayout, 'blocks' | 'links'>
) {
	const props = $derived(getProps());
	const levels = $derived(resolveGraphLayoutLevels(props.blocks, props.links));
	const outgoing = $derived.by(() => {
		const titles: Record<string, string> = Object.fromEntries(
			props.blocks.map((block) => [block.id, block.title])
		);
		const result: Record<
			string,
			{ to: string; title: string; condition?: string; delay?: string }[]
		> = {};
		for (const link of props.links) {
			const title = titles[link.to];
			if (title === undefined || !(link.from in titles) || link.from === link.to) continue;
			(result[link.from] ??= []).push({
				to: link.to,
				title,
				condition: link.condition,
				delay: link.delay
			});
		}
		return result;
	});
	const order: Record<string, number> = $derived(
		Object.fromEntries(props.blocks.map((block, index) => [block.id, index]))
	);
	return {
		get levels() {
			return levels;
		},
		transitions(id: string) {
			return outgoing[id] ?? [];
		},
		indexOf(id: string) {
			return order[id] ?? 0;
		}
	};
}

export default createGraphLayoutState;
