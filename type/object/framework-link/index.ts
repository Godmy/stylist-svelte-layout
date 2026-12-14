/** A transition of GraphLayout from one block to another, with an optional condition and delay. */
export type LayoutFrameworkLink = {
	from: string;
	to: string;
	/** When the transition happens, for example `opened the email`. */
	condition?: string;
	/** Wait before the transition, for example `2 days`. */
	delay?: string;
};
