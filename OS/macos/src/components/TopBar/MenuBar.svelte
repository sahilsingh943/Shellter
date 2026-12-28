<script lang="ts">
	import { click_outside, elevation, focus_outside } from '🍎/actions';
	import Icon from '../Icon.svelte';
	import Menu from './Menu.svelte';
	import { get_menus, menubar } from './menus.svelte.ts';

	const menus = $derived(get_menus());
	const close = () => (menubar.active = '');
</script>

<svelte:window onkeydown={(event) => event.key === 'Escape' && close()} />

<div class="container" use:click_outside={close} use:focus_outside={close}>
	{#each menus as { id, title, items } (id)}
		<div class={id}>
			<button
				class="menu-button"
				class:default-menu={id === 'app'}
				class:apple-icon-button={id === 'apple'}
				style:--scale={menubar.active === id ? 1 : 0}
				aria-label={title}
				aria-expanded={menubar.active === id}
				onclick={() => (menubar.active = menubar.active === id ? '' : id)}
				onpointerenter={() => menubar.active && (menubar.active = id)}
			>
				{#if id === 'apple'}<Icon name="apple" />{:else}{title}{/if}
			</button>

			{#if menubar.active === id}
				<div class="menu-parent" use:elevation={'menubar-menu-parent'}><Menu {items} /></div>
			{/if}
		</div>
	{/each}
</div>

<style>
	.container {
		height: 100%;

		display: flex;
		position: relative;
	}

	.menu-parent {
		position: absolute;
		margin-top: 1.5px;
	}

	.menu-button {
		font-weight: 500;

		border-radius: 0.25rem;

		position: relative;
		z-index: 1;

		padding: 0 0.5rem;

		height: 100%;

		&.default-menu {
			font-weight: 600 !important;
			margin: 0 6px;
		}

		&::after {
			content: '';

			position: absolute;
			top: 0;
			left: 0;
			z-index: -1;

			height: 100%;
			width: 100%;

			border-radius: inherit;

			transform: scale(var(--scale), var(--scale));
			transform-origin: center center;

			transition: transform 100ms ease;

			background-color: hsla(var(--system-color-dark-hsl), 0.2);
		}
	}

	.apple-icon-button {
		margin: 0 0rem 0 0.5rem;
		padding: 0 0.7rem;

		display: block;

		:global(svg) {
			font-size: 1rem;
		}
	}

	/* The clock and the Control Center need the room on a phone. */
	@media (max-width: 600px) {
		.view,
		.go,
		.window {
			display: none;
		}
	}
</style>
