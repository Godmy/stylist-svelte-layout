import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeHeroSection extends ComputeIntersectAll<
	[
		{
			id?: string;
			ariaLabel?: string;
			eyebrow?: string;
			title: string;
			lead?: string;
			level?: 1 | 2;
			imageSrc: string;
			imageAlt: string;
			imageLoading?: 'eager' | 'lazy';
			class?: string;
		}
	]
> {}
