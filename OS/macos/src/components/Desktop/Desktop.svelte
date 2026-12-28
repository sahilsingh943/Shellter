<script>
	import Dock from '../Dock/Dock.svelte';
	import TopBar from '../TopBar/TopBar.svelte';
	import Wallpaper from '../apps/WallpaperApp/Wallpaper.svelte';
	import FileGrid from '../FileGrid.svelte';
	import { home } from '🍎/state/files.svelte.ts';
	import BootupScreen from './BootupScreen.svelte';
	import ContextMenu from './ContextMenu.svelte';
	import WindowsArea from './Window/WindowsArea.svelte';

	const desktop = $derived(home.children.find(({ name }) => name === 'Desktop'));

	/** @type {HTMLElement} */
	let mainEl = $state();
</script>

<div bind:this={mainEl} class="container">
	<FileGrid entries={desktop.children} path={['Desktop']} on_desktop />

	<main>
		<TopBar />
		<WindowsArea />
		<Dock />
	</main>

	<Wallpaper />
	<BootupScreen />

	<ContextMenu target_element={mainEl} />
</div>

<style>
	.container {
		height: 100%;
		width: 100%;
	}

	main {
		position: relative;
		pointer-events: none;

		height: 100%;
		width: 100%;

		display: grid;
		grid-template-rows: auto 1fr auto;
	}

	/* The desktop's files lie under this layer, so only what is drawn on it takes the pointer. */
	main > :global(header),
	main :global([role='application']),
	main :global(.overlay) {
		pointer-events: auto;
	}
</style>
