import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
import type { LayoutHTMLAttributes } from '$stylist/layout/interface/behavior/layout-html-attributes';

export interface RecipePageHeader extends ComputeIntersectAll<
	[
		LayoutHTMLAttributes<HTMLElement>,
		{
			title?: string;
			subtitle?: string;
		}
	]
> {
	description?: string;
	breadcrumbs?: {
		label: string;
		href?: string;
	}[];
	actions?: Snippet;
	class?: string;
}
