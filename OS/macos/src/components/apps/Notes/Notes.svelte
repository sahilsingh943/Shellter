<script lang="ts">
	import { text_files } from '🍎/helpers/files.ts';
	import { add_note, home, view } from '🍎/state/files.svelte.ts';
	import Icon from '../../Icon.svelte';

	const notes = $derived(text_files(home));
	const note = $derived(view.note ?? notes[0]);
</script>

<section class="container">
	<aside>
		<header class="app-window-drag-handle">
			<button aria-label="New note" onclick={add_note}><Icon name="plus" /></button>
		</header>
		<nav aria-label="Notes">
			{#each notes as item}
				<button class:current={item === note} onclick={() => (view.note = item)}>
					<strong>{item.name.replace(/\.txt$/, '')}</strong>
					<span>{item.body.split('\n')[0] || 'No text yet'}</span>
				</button>
			{/each}
		</nav>
	</aside>

	<div class="main">
		<header class="app-window-drag-handle">{note.name.replace(/\.txt$/, '')}</header>
		<textarea aria-label="Note" placeholder="Start writing" spellcheck="false" bind:value={note.body}></textarea>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-columns: 14rem 1fr;

		overflow: hidden;

		border-radius: inherit;

		background-color: var(--system-color-light);
		color: var(--system-color-dark);
	}

	aside {
		display: grid;
		grid-template-rows: 3rem 1fr;

		min-height: 0;

		background-color: hsla(var(--system-color-dark-hsl), 0.05);
		border-right: 1px solid hsla(var(--system-color-dark-hsl), 0.12);

		header {
			display: flex;
			align-items: center;
			justify-content: flex-end;

			padding: 0 0.6rem;

			button {
				width: 2rem;
				height: 2rem;

				border-radius: 0.4rem;

				font-size: 1.1rem;

				&:hover {
					background-color: hsla(var(--system-color-dark-hsl), 0.1);
				}
			}
		}
	}

	nav {
		display: grid;
		align-content: start;
		gap: 2px;

		overflow: auto;
		padding: 0 0.6rem 0.6rem;

		button {
			flex-direction: column;
			align-items: flex-start;
			gap: 0.2rem;

			min-width: 0;
			padding: 0.6rem;

			border-radius: 0.5rem;

			text-align: left;

			&:hover {
				background-color: hsla(var(--system-color-dark-hsl), 0.08);
			}

			&.current {
				background-color: #f9d768;
				color: #1c1c1e;
			}
		}

		strong,
		span {
			overflow: hidden;
			max-width: 100%;

			font-size: 0.8rem;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		strong {
			font-weight: 600;
		}
	}

	.main {
		display: grid;
		grid-template-rows: 3rem 1fr;

		min-width: 0;

		header {
			display: grid;
			place-items: center;

			font-size: 0.85rem;
			font-weight: 600;
		}
	}

	textarea {
		padding: 0.5rem 1.5rem 1.5rem;

		border: 0;

		background: none;
		color: inherit;
		font: inherit;
		font-size: 1rem;
		line-height: 1.6;

		cursor: text;
		resize: none;

		&:focus-visible {
			box-shadow: none;
		}
	}

	@media (max-width: 600px) {
		.container {
			grid-template-columns: 8rem 1fr;
		}

		textarea {
			padding-inline: 0.75rem;
		}
	}
</style>
