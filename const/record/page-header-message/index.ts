import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Messages of PageHeader. */
export const LAYOUT_PAGE_HEADER_MESSAGE = {
	id: 'layout/component/molecule/page-header',
	role: {
		breadcrumb: 'aria-label'
	},
	text: {
		en: {
			breadcrumb: 'Breadcrumb'
		},
		ru: {
			breadcrumb: 'Навигационная цепочка'
		}
	}
} as const satisfies MessageCatalog;
