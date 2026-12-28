export type AppConfig = {
	title: string;

	resizable?: boolean;
	expandable?: boolean;
	height?: string | number;
	width?: string | number;

	/** Break before this app */
	dock_breaks_before?: boolean;
};

export const create_app_config = (et: AppConfig) =>
	({
		dock_breaks_before: false,

		resizable: true,
		expandable: false,

		width: 600,
		height: 500,
		...et,
	}) satisfies AppConfig;
