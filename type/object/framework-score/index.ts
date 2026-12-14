/** A rated criterion of ScaleLayout: a value on a scale from 0 to `max`. */
export type LayoutFrameworkScore = {
	id: string;
	label: string;
	value: number;
	/** Top of this criterion's scale; the layout's `max` when omitted. */
	max?: number;
	hint?: string;
};
