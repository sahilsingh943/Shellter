import { create_app_config } from '🍎/helpers/create-app-config.ts';

export const apps_config = {
	finder: create_app_config({ title: 'Finder', width: 760, height: 460 }),
	safari: create_app_config({ title: 'Safari', width: 960, height: 600 }),
	notes: create_app_config({ title: 'Notes', width: 720, height: 460 }),
	terminal: create_app_config({ title: 'Terminal', width: 640, height: 400 }),
	calendar: create_app_config({ title: 'Calendar', width: 720, height: 520 }),
	calculator: create_app_config({ title: 'Calculator', expandable: true, resizable: false, width: 250, height: 250 * 1.414 }),
	wallpapers: create_app_config({ title: 'Wallpapers', width: 800, height: 600, dock_breaks_before: true }),
};
