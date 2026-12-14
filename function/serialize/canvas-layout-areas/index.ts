/**
 * `grid-template-areas` value from rows of space-separated area names, for example
 * `['a b', 'c d']` → `"a b" "c d"`. Names that are not CSS identifiers become `.` (an empty cell).
 */
export function serializeCanvasLayoutAreas(areas: readonly string[]): string {
	return areas
		.map((row) => {
			const cells = row
				.trim()
				.split(/\s+/)
				.map((cell) => (/^-?[A-Za-z_][\w-]*$/.test(cell) ? cell : '.'));
			return `"${cells.join(' ')}"`;
		})
		.join(' ');
}
