/**
 * Points of `count` blocks evenly spread on a circle in a 0–100 square, starting at the top and
 * going clockwise. `radius` is a percentage of the square side.
 */
export function resolveRadialLayoutPoints(count: number, radius = 38): { x: number; y: number }[] {
	const points: { x: number; y: number }[] = [];
	for (let index = 0; index < count; index += 1) {
		const angle = (2 * Math.PI * index) / count - Math.PI / 2;
		points.push({
			x: Math.round((50 + radius * Math.cos(angle)) * 100) / 100,
			y: Math.round((50 + radius * Math.sin(angle)) * 100) / 100
		});
	}
	return points;
}
