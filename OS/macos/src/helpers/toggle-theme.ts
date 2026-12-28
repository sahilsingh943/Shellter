import { preferences } from '🍎/state/preferences.svelte.ts';

/** A choice made by hand wins over the wallpaper, which otherwise changes the look with the time of day. */
export function toggle_theme() {
	preferences.wallpaper.canControlTheme = false;
	preferences.theme.scheme = preferences.theme.scheme === 'light' ? 'dark' : 'light';
}
