<script lang="ts">
	import { onMount } from 'svelte';
	import { quintInOut } from 'svelte/easing';
	import { tweened } from 'svelte/motion';
		import { elevation } from '🍎/actions';
	import { fade_out } from '🍎/helpers/fade.ts';
	import { sleep } from '🍎/helpers/sleep';
	import Icon from '../Icon.svelte';

	let hidden_splash_screen = $state(false);
	let progress_val = tweened(100, { duration: 1400, easing: quintInOut });

	onMount(async () => {
		$progress_val = 0;
		await sleep(1500);
		hidden_splash_screen = true;
	});
</script>

{#if !hidden_splash_screen}
	<div out:fade_out={{ duration: 500 }} class="splash-screen" use:elevation={'bootup-screen'}>
		<Icon name="apple" />

		<div
			class="progress"
			role="progressbar"
			aria-valuenow={100 - $progress_val}
			aria-valuemin={0}
			aria-valuemax={100}
			aria-valuetext="Starting the demo"
		>
			<div class="indicator" style:translate="-{$progress_val}% 0"></div>
		</div>
	</div>
{/if}

<style>
	.splash-screen {
		position: fixed;
		top: 0;
		bottom: 0;

		height: 100vh;
		width: 100vw;

		cursor: none;

		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		gap: 2rem;

		animation-fill-mode: forwards;

		background-color: #000;

		:global(svg) {
			font-size: 100px;
			color: white;
		}
	}

	.progress {
		border-radius: 50px;

		height: 4px;
		width: 150px;

		overflow-x: hidden;

		background-color: var(--system-color-grey-800);
	}

	.indicator {
		background-color: var(--system-color-grey-100);

		border-radius: inherit;

		width: 100%;
		height: 100%;

		transform: translateX(-0%);
	}
</style>
