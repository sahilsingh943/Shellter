<script lang="ts">

	import ActionCenterToggle from './ActionCenterToggle.svelte';
	import MenuBar from './MenuBar.svelte';
	import AboutDialog from './AboutDialog.svelte';
	import TopBarTime from './TopBarTime.svelte';
</script>

<header>
	<MenuBar />

	<span style:flex="1 1 auto"></span>

	<ActionCenterToggle />

	<TopBarTime />
</header>

<AboutDialog />

<style>
	header {
		display: flex;
		align-items: center;

		position: relative;

		width: 100%;
		height: 1.8rem;

		background-color: hsla(var(--system-color-light-hsl), 0.55);

		color: var(--system-color-light-contrast);
		fill: var(--system-color-light-contrast);

		:global(button),
		:global(time) {
			font-weight: 500;
			font-size: 0.8rem;
			font-family: var(--system-font-family);

			letter-spacing: 0.3px;

			position: relative;

			text-shadow: 0 0 1px hsla(0, 0%, 0%, 0.1);
		}
	}

	header::before {
		content: '';

		width: inherit;
		height: inherit;

		position: fixed;
		left: 0;
		top: 0;

		z-index: 0;
		backdrop-filter: blur(12px);
	}
</style>
