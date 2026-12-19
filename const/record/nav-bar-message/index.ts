import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Interface messages for layout/component/molecule/nav-bar. */
export const LAYOUT_NAV_BAR_MESSAGE = {
	id: 'layout/component/molecule/nav-bar',
	role: {
		open: 'aria-label'
	},
	text: {
		en: {
			open: 'Open navigation menu'
		},
		ru: {
			open: 'Открыть меню навигации'
		}
	}
} as const satisfies MessageCatalog;
