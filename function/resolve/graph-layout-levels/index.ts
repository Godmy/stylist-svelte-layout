import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkLink } from '$stylist/layout/type/object/framework-link';

/**
 * Columns of a branching scenario: blocks without incoming links start the first column, every
 * other block sits one column after its earliest predecessor. Blocks reached only through a cycle
 * or not linked at all keep their order in a final column, so every block is shown once.
 */
export function resolveGraphLayoutLevels(
	blocks: readonly LayoutFrameworkBlock[],
	links: readonly LayoutFrameworkLink[]
): LayoutFrameworkBlock[][] {
	const ids = new Set(blocks.map((block) => block.id));
	const valid = links.filter(
		(link) => ids.has(link.from) && ids.has(link.to) && link.from !== link.to
	);
	const incoming = new Set(valid.map((link) => link.to));
	const level = new Map<string, number>();
	const queue = blocks.filter((block) => !incoming.has(block.id)).map((block) => block.id);
	for (const id of queue) level.set(id, 0);
	for (let cursor = 0; cursor < queue.length; cursor += 1) {
		const id = queue[cursor];
		for (const link of valid) {
			if (link.from !== id || level.has(link.to)) continue;
			level.set(link.to, (level.get(id) ?? 0) + 1);
			queue.push(link.to);
		}
	}
	const columns: LayoutFrameworkBlock[][] = [];
	const rest: LayoutFrameworkBlock[] = [];
	for (const block of blocks) {
		const depth = level.get(block.id);
		if (depth === undefined) {
			rest.push(block);
			continue;
		}
		(columns[depth] ??= []).push(block);
	}
	if (rest.length) columns.push(rest);
	return columns.filter(Boolean);
}
