<script lang="ts">
	import type { Entry } from '🍎/helpers/files.ts';
	import { open_entry } from '🍎/state/files.svelte.ts';
	import FileIcon from './FileIcon.svelte';

	const { entries, path, on_desktop = false }: { entries: Entry[]; path: string[]; on_desktop?: boolean } = $props();
</script>

<ul class:on-desktop={on_desktop}>
	{#each entries as entry (entry.name)}
		<li>
			<button onclick={() => open_entry(entry, path)}>
				<FileIcon {entry} />
				<span>{entry.name}</span>
			</button>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
		align-content: start;
		gap: 0.5rem;

		padding: 1rem;

		list-style: none;
	}

	button {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;

		width: 100%;
		padding: 0.6rem 0.3rem;

		border-radius: 0.5rem;

		color: var(--system-color-dark);
		font-size: 0.8rem;
		line-height: 1.3;

		&:hover,
		&:focus-visible {
			background-color: hsla(var(--system-color-dark-hsl), 0.1);
		}
	}

	span {
		max-width: 100%;
		overflow-wrap: anywhere;
	}

	/* Fills columns from the right edge, as on a Mac. */
	.on-desktop {
		position: absolute;
		top: 1.8rem;
		right: 0;

		grid-auto-flow: column;
		grid-template-rows: repeat(auto-fill, 7rem);
		grid-template-columns: none;
		grid-auto-columns: 6.5rem;
		direction: rtl;

		height: calc(100% - 7.5rem);
		padding: 0.5rem;

		button {
			direction: ltr;
			color: white;
			text-shadow: 0 1px 3px hsla(0, 0%, 0%, 0.8);
		}
	}
</style>
