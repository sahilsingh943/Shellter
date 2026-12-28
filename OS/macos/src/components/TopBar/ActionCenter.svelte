<script lang="ts">
	import { onMount } from 'svelte';


	import { colors } from '🍎/configs/theme/colors.config';
	import { wallpapers_config } from '🍎/configs/wallpapers/wallpaper.config';
	import { toggle_theme } from '🍎/helpers/toggle-theme.ts';
	import { open_app } from '🍎/state/apps.svelte.ts';
	import { preferences } from '🍎/state/preferences.svelte.ts';

	import Icon from '../Icon.svelte';
	import ActionCenterSurface from './ActionCenterSurface.svelte';
	import ActionCenterTile from './ActionCenterTile.svelte';

	let containerEl: HTMLElement;

	function toggleMotionPreference() {
		preferences.reduced_motion = !preferences.reduced_motion;
	}

	onMount(() => containerEl?.focus());
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<section
	class="container"
	class:dark={preferences.theme.scheme === 'dark'}
	tabindex={-1}
	bind:this={containerEl}
>
	<ActionCenterSurface
		grid={[
			[1, 6],
			[1, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={toggle_theme}>
			<span class="toggle-icon" class:filled={preferences.theme.scheme === 'dark'}>
				<Icon name="dark" />
			</span>
			Dark mode
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[7, 6],
			[1, 2],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={toggleMotionPreference}>
			<span class="toggle-icon" class:filled={!preferences.reduced_motion}>
				<Icon name="motion" />
			</span>
			Animations
		</ActionCenterTile>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[3, 2],
		]}
	>
			<div class="color-picker">
				<p>System Color</p>
				<div class="color-palette">
					{#each Object.keys(colors) as colorID}
						{@const { contrastHsl, hsl } = colors[colorID][preferences.theme.scheme]}

						<button
							aria-label={colorID}
							style:--color-hsl={hsl}
							style:--color-contrast-hsl={contrastHsl}
							onclick={() => (preferences.theme.primaryColor = colorID)}
						>
							{#if preferences.theme.primaryColor === colorID}
								<Icon name="check" />
							{/if}
						</button>
					{/each}
				</div>
			</div>
	</ActionCenterSurface>

	<ActionCenterSurface
		grid={[
			[1, 12],
			[5, 3],
		]}
	>
		<ActionCenterTile grid={[1, 1]} onclick={() => open_app('wallpapers')}>
			<div class="wallpaper-tile">
				<img
					class="wallpaper-thumbnail"
					src={wallpapers_config[preferences.wallpaper.id].thumbnail}
					alt="Current wallpaper"
				/>

				<div class="wallpaper-info">
					<h3>{wallpapers_config[preferences.wallpaper.id].name}</h3>
					<p>{wallpapers_config[preferences.wallpaper.id].type} wallpaper</p>
				</div>
			</div>
		</ActionCenterTile>
	</ActionCenterSurface>
</section>

<style>
	.container {
		--border-size: 0;

		display: grid;
		grid-template-columns: repeat(12, 1fr);
		grid-auto-rows: minmax(1.55rem, auto);
		gap: 0.75rem;

		width: 19.5rem;

		padding: 0.75rem;

		position: relative;

		user-select: none;

		background-color: hsla(var(--system-color-light-hsl), 0.3);

		border-radius: 1rem;

		box-shadow:
			hsla(0, 0%, 0%, 0.3) 0px 0px 11px 0px,
			inset 0 0 0 var(--border-size) hsla(var(--system-color-dark-hsl), 0.3),
			0 0 0 var(--border-size) hsla(var(--system-color-light-hsl), 0.3);

		&.dark {
			--border-size: 0.5px;
		}

		&::before {
			content: '';

			width: 100%;
			height: 100%;

			border-radius: inherit;

			position: absolute;
			left: 0;
			top: 0;

			z-index: -1;
			backdrop-filter: blur(12px);
		}
	}

	.toggle-icon {
		--size: 1.7rem;

		--bgcolor: var(--system-color-dark-hsl);
		--bgalpha: 0.1;

		--svgcolor: var(--system-color-light-contrast-hsl);
		--svgalpha: 0.9;

		height: var(--size) !important;
		width: var(--size);

		padding: 0;

		display: flex;
		justify-content: center;
		place-items: center;

		border-radius: 50%;

		background-color: hsla(var(--bgcolor), var(--bgalpha));

		transition:
			box-shadow 100ms ease,
			background-color 150ms ease;

		:global(svg) {
			color: hsla(var(--svgcolor), var(--svgalpha));
		}

		&:focus-visible {
			box-shadow: 0 0 0 0.25rem hsla(var(--bgcolor), 0.4);
		}

		&.filled {
			--bgcolor: var(--system-color-primary-hsl);
			--bgalpha: 1;

			--svgcolor: var(--system-color-primary-contrast-hsl);
			--svgalpha: 1;
		}
	}

	.wallpaper-tile {
		height: 100%;
		width: 100%;

		display: grid;
		grid-template-columns: auto 1fr;
		gap: 1rem;
		align-items: center;

		padding: 0.25rem 0 0.25rem 0.25rem;

		img {
			aspect-ratio: 1 / 1;
			height: 4.5rem;

			object-fit: cover;

			border-radius: 0.5rem;
		}

		h3 {
			width: 100%;

			font-size: 1rem;
			line-height: 1.618;
		}

		p {
			text-transform: capitalize;
			font-size: 0.8rem;
			font-weight: 400;
		}
	}

	.color-picker {
		height: max-content;
		width: 100%;

		display: grid;
		gap: 0.5rem;

		padding: 0.25rem;

		.color-palette {
			margin-top: 0.5rem;

			display: flex;
			justify-content: space-between;

			width: 100%;

			button {
				height: 1.4rem;
				width: 1.4rem;

				color: hsl(var(--color-contrast-hsl));

				border-radius: 50%;

				background-color: hsl(var(--color-hsl));

				transition: box-shadow 200ms ease-in;

				&:hover,
				&:focus-visible {
					box-shadow: 0 0 0 0.2rem hsla(var(--color-hsl), 0.25);
				}
			}
		}
	}
</style>
