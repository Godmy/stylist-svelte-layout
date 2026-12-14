/** SVG `points` attribute of a polygon through the given points, for example `50,8 92,50 50,92`. */
export function serializeRadialLayoutPolygon(points: readonly { x: number; y: number }[]): string {
	return points.map((point) => `${point.x},${point.y}`).join(' ');
}
