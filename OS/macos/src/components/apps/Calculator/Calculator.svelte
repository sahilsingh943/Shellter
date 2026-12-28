<script lang="ts">
	import { cleared, press } from '../../../../../../src/components/WindowsDemo/calculator.ts';
	import { apps } from '🍎/state/apps.svelte.ts';

	const keys = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='];
	const typed_keys: Record<string, string> = { '/': '÷', '*': '×', '-': '−', Enter: '=', Backspace: '⌫', c: 'C' };
	const names: Record<string, string> = { C: 'Clear', '±': 'Change sign', '%': 'Percent', '÷': 'Divide', '×': 'Multiply', '−': 'Subtract', '+': 'Add', '=': 'Equals', '.': 'Point' };

	let state = $state.raw(cleared);

	function type(event: KeyboardEvent) {
		if (apps.active !== 'calculator' || apps.minimized.calculator || event.metaKey || event.ctrlKey) return;
		const key = typed_keys[event.key] ?? event.key;
		if (key !== '⌫' && !keys.includes(key)) return;
		event.preventDefault();
		state = press(state, key);
	}
</script>

<svelte:window onkeydown={type} />

<section class="container">
	<header class="app-window-drag-handle"></header>

	<section class="show-area" class:long={state.display.length > 8} role="status">{state.display}</section>

	<section class="buttons-container">
		{#each keys as key}
			<button
				class={'÷×−+='.includes(key) ? 'operation-button' : /[\d.]/.test(key) ? 'number-button' : 'top-row-button'}
				class:curved-bottom-left-button={key === '0'}
				class:curved-bottom-right-button={key === '='}
				style:grid-column={key === '0' ? '1 / span 2' : undefined}
				aria-label={names[key]}
				onclick={() => (state = press(state, key))}
			>
				{key}
			</button>
		{/each}
	</section>
</section>

<style>
	header {
		padding: 1rem;
	}

	.container {
		height: 100%;
		width: 100%;

		background-color: hsla(240, 5%, 12%, 0.7);
		backdrop-filter: blur(15px);

		border-radius: inherit;

		display: grid;
		grid-template-rows: auto auto 1fr;

		font-family: var(--system-font-family) !important;
	}

	.buttons-container {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(5, 1fr);
		gap: 1px;

		margin: 1.5px;

		& > button {
			font-size: 1.414rem;
			font-weight: 400 !important;
			color: white;
			fill: white;
		}

		:global(svg) {
			font-size: 1.2rem;
		}
	}

	.top-row-button {
		background-color: hsla(240, 5%, 12%, 0.2);
	}

	.number-button {
		background-color: hsla(240, 5%, 80%, 0.25);
	}

	.operation-button {
		background-color: hsl(37deg 98% 51%);
	}

	.curved-bottom-left-button {
		border-radius: 0 0 0 0.7rem;
	}

	.curved-bottom-right-button {
		border-radius: 0 0 0.7rem 0;
	}

	.show-area {
		font-size: 3rem;

		&.long {
			font-size: 1.6rem;
			line-height: 3.6rem;
		}

		color: white;
		text-align: end;
		font-weight: 200;

		overflow: hidden;
		white-space: nowrap;

		padding: 0.5rem 1rem;
	}

	:global(.tl-container.calculator) {
		top: 0.7rem;
		left: 0.7rem;
	}
</style>
