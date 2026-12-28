import { apps_config } from '🍎/configs/apps/apps-config.ts';
import { toggle_theme } from '🍎/helpers/toggle-theme.ts';
import { apps, close_app, minimize_app, open_app } from '🍎/state/apps.svelte.ts';
import { add_folder, add_note, show_folder, view } from '🍎/state/files.svelte.ts';

export interface MenuItem {
	title: string;
	action: () => void;
	disabled?: boolean;
	breakAfter?: boolean;
}

export const menubar = $state({ active: '', about_open: false });

/** Every item does something; leave out what the demo cannot do. */
export function get_menus(): { id: string; title: string; items: MenuItem[] }[] {
	const app = apps_config[apps.active].title;
	const no_window = !apps.open[apps.active] || apps.minimized[apps.active];
	const about = () => (menubar.about_open = true);

	return [
		{
			id: 'apple',
			title: 'Apple',
			items: [
				{ title: 'About This Demo', action: about, breakAfter: true },
				{ title: 'Change Wallpaper...', action: () => open_app('wallpapers'), breakAfter: true },
				{ title: 'Restart...', action: () => location.reload() },
			],
		},
		{
			id: 'app',
			title: app,
			items: [{ title: `Quit ${app}`, action: () => close_app(apps.active), disabled: !apps.open[apps.active] }],
		},
		{
			id: 'file',
			title: 'File',
			items: [
				{ title: 'New Finder Window', action: () => show_folder(['Documents']) },
				{
					title: 'New Folder',
					action: () => {
						const path = view.finder[0] === 'Applications' ? ['Documents'] : [...view.finder];
						add_folder(path);
						show_folder(path);
					},
				},
				{ title: 'New Note', action: add_note, breakAfter: true },
				{ title: 'Close Window', action: () => close_app(apps.active), disabled: no_window },
			],
		},
		{
			id: 'view',
			title: 'View',
			items: [{ title: 'Switch Light and Dark', action: toggle_theme }],
		},
		{
			id: 'go',
			title: 'Go',
			items: [
				{ title: 'Home', action: () => show_folder([]) },
				...['Desktop', 'Documents', 'Downloads', 'Pictures', 'Applications'].map((name) => ({ title: name, action: () => show_folder([name]) })),
			],
		},
		{
			id: 'window',
			title: 'Window',
			items: [{ title: 'Minimize', action: () => minimize_app(apps.active), disabled: no_window }],
		},
	];
}
