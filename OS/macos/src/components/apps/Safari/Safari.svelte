<script lang="ts">
	import { apps } from '🍎/state/apps.svelte.ts';
	import Icon from '../../Icon.svelte';

	const favorites = [
		{ name: 'Wikipedia', letter: 'W', color: '#4a4a4f', url: 'https://en.wikipedia.org/' },
		{ name: 'Google', letter: 'G', color: '#2f7de1', url: 'https://www.google.com/webhp?igu=1' },
		{ name: 'OpenStreetMap', letter: 'O', color: '#4f9e58', url: 'https://www.openstreetmap.org/export/embed.html' },
		{ name: 'Svelte', letter: 'S', color: '#e4573d', url: 'https://svelte.dev/' },
	];

	let typed = $state('');
	let url = $state('');

	function open(address: string) {
		typed = address;
		url = address;
	}

	function submit(event: SubmitEvent) {
		event.preventDefault();
		const text = typed.trim();
		if (!text) return;
		const is_address = /^(https?:\/\/)?[^\s/]+\.[a-z]{2,}(\/\S*)?$/i.test(text);
		open(
			is_address
				? `https://${text.replace(/^https?:\/\//i, '')}`
				: `https://www.google.com/search?igu=1&q=${encodeURIComponent(text)}`,
		);
	}
</script>

<section class="container">
	<header class="app-window-drag-handle">
		<button aria-label="Start page" onclick={() => open('')}><Icon name="home" /></button>
		<form onsubmit={submit}>
			<input aria-label="Search or enter an address" placeholder="Search or enter an address" bind:value={typed} autocapitalize="off" spellcheck="false" />
		</form>
	</header>

	{#if url}
		<iframe src={url} title="Web page" referrerpolicy="no-referrer" class:dragging={apps.is_being_dragged}></iframe>
	{:else}
		<div class="start">
			<h2>Favorites</h2>
			<ul>
				{#each favorites as { name, letter, color, url }}
					<li><button onclick={() => open(url)}><span style:background-color={color} aria-hidden="true">{letter}</span>{name}</button></li>
				{/each}
			</ul>
			<p>Some sites do not allow being opened inside another page and stay empty here.</p>
		</div>
	{/if}
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 3.25rem 1fr;

		overflow: hidden;

		border-radius: inherit;

		background-color: var(--system-color-light);
		color: var(--system-color-dark);
	}

	header {
		display: flex;
		align-items: center;
		gap: 0.75rem;

		padding: 0 1rem 0 5.5rem;

		background-color: hsla(var(--system-color-dark-hsl), 0.07);

		button {
			width: 2rem;
			height: 2rem;

			border-radius: 0.4rem;

			font-size: 1.1rem;

			&:hover {
				background-color: hsla(var(--system-color-dark-hsl), 0.1);
			}
		}

		form {
			flex: 1;
			min-width: 0;
			max-width: 32rem;
			margin-inline: auto;
		}

		input {
			width: 100%;
			height: 2rem;
			padding: 0 0.75rem;

			border: 0;
			border-radius: 0.5rem;

			background-color: hsla(var(--system-color-dark-hsl), 0.1);
			color: inherit;
			font: inherit;
			font-size: 0.85rem;
			text-align: center;

			cursor: text;

			&::placeholder {
				color: hsla(var(--system-color-dark-hsl), 0.65);
			}
		}
	}

	iframe {
		width: 100%;
		height: 100%;

		border: 0;

		background-color: white;

		/* Otherwise the page swallows the pointer while its window is dragged. */
		&.dragging {
			pointer-events: none;
		}
	}

	.start {
		overflow: auto;
		padding: 2.5rem 1.5rem;

		h2 {
			max-width: 32rem;
			margin: 0 auto 1rem;

			font-size: 1.3rem;
			font-weight: 600;
		}

		ul {
			display: grid;
			grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
			gap: 0.75rem;

			max-width: 32rem;
			margin: 0 auto;
			padding: 0;

			list-style: none;
		}

		button {
			flex-direction: column;
			gap: 0.5rem;

			width: 100%;
			padding: 0.6rem 0;

			border-radius: 0.6rem;

			font-size: 0.8rem;

			&:hover {
				background-color: hsla(var(--system-color-dark-hsl), 0.08);
			}
		}

		span {
			display: grid;
			place-items: center;

			width: 3.5rem;
			height: 3.5rem;

			border-radius: 0.8rem;

			color: white;
			font-size: 1.5rem;
			font-weight: 600;
		}

		p {
			max-width: 32rem;
			margin: 2rem auto 0;

			color: hsla(var(--system-color-dark-hsl), 0.65);
			font-size: 0.8rem;
		}
	}
</style>
