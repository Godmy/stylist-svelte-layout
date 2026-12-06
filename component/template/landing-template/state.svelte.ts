import type { RecipeLandingTemplate } from '$stylist/layout/interface/recipe/landing-template';
/** Reactive behavior of landing-template; props are read lazily when needed. */
export function createLandingTemplateComponentState(_props?: () => RecipeLandingTemplate) {
	let menuOpen = $state(false);
	return {
		get menuOpen(): typeof menuOpen {
			return menuOpen;
		},
		set menuOpen(__nextValue: typeof menuOpen) {
			menuOpen = __nextValue;
		}
	};
}
export default createLandingTemplateComponentState;
