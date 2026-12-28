/** The frame has no storage of its own, so settings last until it restarts. */
export function persisted<T extends object>(_key: string, initial: T) {
	const state = $state(initial);
	return state;
}
