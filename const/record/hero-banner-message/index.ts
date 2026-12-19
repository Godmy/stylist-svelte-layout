import type { MessageCatalog } from '$stylist/localization/type/object/message-catalog';

/** Interface messages for layout/component/organism/hero-banner. */
export const LAYOUT_HERO_BANNER_MESSAGE = {
	id: 'layout/component/organism/hero-banner',
	role: {
		next: 'action',
		pan: 'aria-label',
		left: 'aria-label',
		right: 'aria-label'
	},
	text: {
		en: {
			next: 'Continue',
			pan: 'Banner: scroll horizontally to see the full image',
			left: 'Scroll banner left',
			right: 'Scroll banner right'
		},
		ru: {
			next: 'Продолжить',
			pan: 'Баннер: прокрутите по горизонтали, чтобы увидеть изображение целиком',
			left: 'Прокрутить баннер влево',
			right: 'Прокрутить баннер вправо'
		}
	}
} as const satisfies MessageCatalog;
