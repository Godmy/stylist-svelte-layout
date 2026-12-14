import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';

/** A dated item of TimelineLayout: a bar in gantt mode, an entry in calendar mode, a card in kanban mode. */
export type LayoutTimelineItem = {
	id: string;
	title: string;
	/** ISO date `YYYY-MM-DD`. */
	start: string;
	/** ISO date `YYYY-MM-DD`; a one-day item when omitted. */
	end?: string;
	/** Kanban column, for example a status or a channel. */
	lane?: string;
	hint?: string;
	tone?: LayoutFrameworkTone;
};
