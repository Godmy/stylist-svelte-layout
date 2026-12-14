import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeFeatureItems extends ComputeIntersectAll<
	[
		{
			id?: string;
			ariaLabel: string;
			/** Short value and its caption, e.g. a metric `['3×', 'faster reviews']`. */
			items: [string, string][];
			class?: string;
		}
	]
> {}
