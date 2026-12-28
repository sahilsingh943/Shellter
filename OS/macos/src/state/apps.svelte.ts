import { apps_config } from '🍎/configs/apps/apps-config';

export type AppID = keyof typeof apps_config;

const for_each_app = <T>(value: T) =>
	Object.fromEntries(Object.keys(apps_config).map((id) => [id, value])) as Record<AppID, T>;

export const apps = $state({
	open: for_each_app(false),
	minimized: for_each_app(false),
	fullscreen: for_each_app(false),
	z_indices: for_each_app(0),

	active: 'finder' as AppID,

	/** Initialize with -2, so that it becomes 0 when initialised */
	active_z_index: -2,

	is_being_dragged: false as boolean,
});

export function open_app(id: AppID) {
	apps.open[id] = true;
	apps.minimized[id] = false;
	apps.active = id;
}

/** The menu bar follows the window on top, and falls back to Finder like a Mac does. */
function activate_next() {
	const next = (Object.keys(apps.open) as AppID[])
		.filter((id) => apps.open[id] && !apps.minimized[id])
		.sort((a, b) => apps.z_indices[b] - apps.z_indices[a])[0];
	apps.active = next ?? 'finder';
}

export function close_app(id: AppID) {
	apps.open[id] = false;
	apps.minimized[id] = false;
	apps.fullscreen[id] = false;
	activate_next();
}

export function minimize_app(id: AppID) {
	apps.minimized[id] = true;
	activate_next();
}
