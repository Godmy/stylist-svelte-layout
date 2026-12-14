import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeResultSection extends ComputeIntersectAll<
	[
		{
			id?: string;
			ariaLabel: string;
			eyebrow: string;
			title: string;
			body: string;
			imageSrc: string;
			imageAlt: string;
			class?: string;
		}
	]
> {}
