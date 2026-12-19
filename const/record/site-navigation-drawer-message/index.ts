import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Interface messages for layout/component/organism/site-navigation-drawer. */
export const LAYOUT_SITE_NAVIGATION_DRAWER_MESSAGE = {
	id: 'layout/component/organism/site-navigation-drawer',
	role: {
		close: 'aria-label'
	},
	text: {
		en: {
			close: 'Close navigation menu'
		},
		ru: {
			close: 'Закрыть меню навигации'
		}
	}
} as const satisfies MessageCatalog;
