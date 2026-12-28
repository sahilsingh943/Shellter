<script lang="ts">
	import Icon from '../Icon.svelte';
	import SystemDialog from '../SystemUI/SystemDialog.svelte';
	import { menubar } from './menus.svelte.ts';

	let dialog: SystemDialog;

	$effect(() => {
		if (menubar.about_open) dialog.open();
	});
</script>

<SystemDialog bind:this={dialog} on_close={() => (menubar.about_open = false)}>
	<section>
		<Icon name="apple" />
		<h2 id="info-title">macOS demo</h2>
		<p id="info-description">
			A copy of the desktop made for the web, not a running macOS. Nothing is saved. Built on the open source project macos-web by Puru Vijay.
		</p>
		<button onclick={() => dialog.close()}>OK</button>
	</section>
</SystemDialog>

<style>
	section {
		display: grid;
		justify-items: center;
		gap: 0.9rem;

		max-width: 20rem;

		color: var(--system-color-dark);
		font-size: 0.9rem;
		line-height: 1.5;
		text-align: center;

		& > :global(svg) {
			font-size: 3.5rem;
		}
	}

	h2 {
		font-size: 1.2rem;
		font-weight: 600;
	}

	button {
		width: 100%;
		height: 2.2rem;

		border-radius: 0.5rem;

		background-color: var(--system-color-primary);
		color: white;
		font-weight: 500;
	}
</style>
