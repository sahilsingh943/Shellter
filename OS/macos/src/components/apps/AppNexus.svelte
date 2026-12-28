<script lang="ts">
	import type { Component } from 'svelte';
	import type { AppID } from '🍎/state/apps.svelte';
	import Calculator from './Calculator/Calculator.svelte';
	import Calendar from './Calendar/Calendar.svelte';
	import Finder from './Finder/Finder.svelte';
	import Notes from './Notes/Notes.svelte';
	import Safari from './Safari/Safari.svelte';
	import Terminal from './Terminal/Terminal.svelte';
	import Wallpapers from './WallpaperApp/WallpaperSelectorApp.svelte';

	const { app_id }: { app_id: AppID } = $props();

	const components: Record<AppID, Component> = {
		finder: Finder,
		safari: Safari,
		notes: Notes,
		terminal: Terminal,
		calendar: Calendar,
		calculator: Calculator,
		wallpapers: Wallpapers,
	};

	const App = $derived(components[app_id]);
</script>

<App />
