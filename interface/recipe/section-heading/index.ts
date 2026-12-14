import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeSectionHeading extends ComputeIntersectAll<
	[
		{
			eyebrow?: string;
			title: string;
			level?: 2 | 3;
			class?: string;
		}
	]
> {}
