import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';
import type { LandingNav } from '$stylist/layout/type/object/landing-nav';
import type { LandingSection } from '$stylist/layout/type/object/landing-section';
export interface RecipeLanding extends ComputeIntersectAll<
	[
		{
			nav: LandingNav;
			sections: LandingSection[];
			footer?: Snippet;
			stickyNav?: boolean;
			class?: string;
		}
	]
> {}
