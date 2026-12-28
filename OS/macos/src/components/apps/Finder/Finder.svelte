<script lang="ts">
	import { find } from '🍎/helpers/files.ts';
	import { apps_config } from '🍎/configs/apps/apps-config.ts';
	import { open_app, type AppID } from '🍎/state/apps.svelte.ts';
	import { add_folder, home, show_folder, view } from '🍎/state/files.svelte.ts';
	import FileGrid from '../../FileGrid.svelte';
	import Icon from '../../Icon.svelte';

	const places = ['Desktop', 'Documents', 'Downloads', 'Pictures'];
	const applications = 'Applications';

	const in_applications = $derived(view.finder[0] === applications);
	const folder = $derived(find(home, view.finder));
	const title = $derived(view.preview?.name ?? view.finder.at(-1) ?? 'Home');

	function go_back() {
		if (view.preview) view.preview = null;
		else show_folder(view.finder.slice(0, -1));
	}
</script>

<section class="container">
	<aside>
		<header class="app-window-drag-handle"></header>
		<nav aria-label="Places">
			<p>Favorites</p>
			{#each [applications, ...places] as place}
				<button class:current={view.finder[0] === place} onclick={() => show_folder([place])}>{place}</button>
			{/each}
		</nav>
	</aside>

	<div class="main">
		<header class="app-window-drag-handle">
			<button aria-label="Back" disabled={!view.preview && view.finder.length === 0} onclick={go_back}><Icon name="left" /></button>
			<h1>{title}</h1>
			<button aria-label="New folder" disabled={in_applications || view.preview !== null} onclick={() => add_folder(view.finder)}><Icon name="plus" /></button>
		</header>

		<div class="content">
			{#if view.preview}
				<img class="preview" src={view.preview.src} alt={view.preview.name} />
			{:else if in_applications}
				<div class="applications">
					{#each Object.entries(apps_config) as [id, { title }]}
						<button onclick={() => open_app(id as AppID)}><img src="./app-icons/{id}.webp" alt="" draggable="false" />{title}</button>
					{/each}
				</div>
			{:else if folder?.kind === 'folder' && folder.children.length > 0}
				<FileGrid entries={folder.children} path={view.finder} />
			{:else}
				<p class="empty">This folder is empty</p>
			{/if}
		</div>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-columns: 11rem 1fr;

		overflow: hidden;

		border-radius: inherit;

		background-color: var(--system-color-light);
		color: var(--system-color-dark);
	}

	aside {
		background-color: hsla(var(--system-color-dark-hsl), 0.07);
		border-right: 1px solid hsla(var(--system-color-dark-hsl), 0.12);

		header {
			height: 3rem;
		}

		p {
			padding: 0 0.6rem 0.3rem;

			color: hsla(var(--system-color-dark-hsl), 0.65);
			font-size: 0.72rem;
			font-weight: 600;
		}
	}

	nav {
		display: grid;
		gap: 2px;

		padding: 0 0.6rem;

		button {
			justify-content: flex-start;

			padding: 0.4rem 0.6rem;

			border-radius: 0.4rem;

			font-size: 0.85rem;

			&:hover,
			&.current {
				background-color: hsla(var(--system-color-dark-hsl), 0.12);
			}
		}
	}

	.main {
		display: grid;
		grid-template-rows: 3rem 1fr;

		min-width: 0;
		min-height: 0;

		header {
			display: flex;
			align-items: center;
			gap: 0.5rem;

			padding: 0 0.75rem;

			border-bottom: 1px solid hsla(var(--system-color-dark-hsl), 0.12);

			button {
				width: 2rem;
				height: 2rem;

				border-radius: 0.4rem;

				font-size: 1.1rem;

				&:hover:enabled {
					background-color: hsla(var(--system-color-dark-hsl), 0.1);
				}

				&:disabled {
					opacity: 0.35;
				}
			}
		}
	}

	h1 {
		flex: 1;
		overflow: hidden;

		font-size: 0.95rem;
		font-weight: 600;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.content {
		overflow: auto;
	}

	.preview {
		display: block;

		width: 100%;
		height: 100%;
		padding: 1rem;

		object-fit: contain;
	}

	.applications {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(6.5rem, 1fr));
		gap: 0.5rem;

		padding: 1rem;

		button {
			flex-direction: column;
			gap: 0.3rem;

			padding: 0.5rem;

			border-radius: 0.5rem;

			font-size: 0.8rem;

			&:hover {
				background-color: hsla(var(--system-color-dark-hsl), 0.1);
			}
		}

		img {
			width: 3.75rem;
			height: 3.75rem;
		}
	}

	.empty {
		padding: 4rem 1rem;

		color: hsla(var(--system-color-dark-hsl), 0.65);
		font-size: 0.9rem;
		text-align: center;
	}

	@media (max-width: 600px) {
		.container {
			grid-template-columns: 7.5rem 1fr;
		}

		nav {
			padding: 0 0.3rem;
		}
	}
</style>
