import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';

/** A structured card of CardsLayout: a title and labelled fields; a list field holds several values. */
export type LayoutFrameworkCard = {
	id: string;
	title: string;
	subtitle?: string;
	fields: { label: string; value: string | string[] }[];
	tone?: LayoutFrameworkTone;
};
