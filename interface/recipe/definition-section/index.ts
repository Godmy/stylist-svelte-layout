import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
export interface RecipeDefinitionSection extends ComputeIntersectAll<
	[
		{
			id?: string;
			ariaLabel: string;
			eyebrow: string;
			text: string;
			body: string;
			paragraphs?: string[];
			imageSrc: string;
			imageAlt: string;
			class?: string;
		}
	]
> {}
