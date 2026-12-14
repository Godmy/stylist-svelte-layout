/** Splits items into rows of `columns` cells, row by row; the last row may be shorter. */
export function transformMatrixLayoutRows<T>(items: readonly T[], columns: number): T[][] {
	const size = Math.max(1, Math.floor(columns));
	const rows: T[][] = [];
	for (let index = 0; index < items.length; index += size)
		rows.push(items.slice(index, index + size));
	return rows;
}
