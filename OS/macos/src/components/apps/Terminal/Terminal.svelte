<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { run } from '🍎/helpers/terminal.ts';
	import { home } from '🍎/state/files.svelte.ts';

	let path = $state<string[]>([]);
	let typed = $state('');
	let lines = $state<{ prompt: string; command: string; output: string }[]>([]);
	let past = 0;

	let input: HTMLInputElement;
	let screen: HTMLElement;

	const prompt = $derived(`guest@shellter ${path.at(-1) ?? '~'} %`);

	async function submit(event: SubmitEvent) {
		event.preventDefault();
		if (typed.trim() === 'clear') lines = [];
		else {
			const result = run(typed, home, path);
			lines.push({ prompt, command: typed, output: result.output });
			path = result.path;
		}
		past = 0;
		typed = '';
		await tick();
		screen.scrollTop = screen.scrollHeight;
	}

	function recall(event: KeyboardEvent) {
		if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
		event.preventDefault();
		past = Math.min(Math.max(past + (event.key === 'ArrowUp' ? 1 : -1), 0), lines.length);
		typed = past ? lines[lines.length - past].command : '';
	}

	// A frame later, because the window takes the focus when it opens.
	onMount(() => void requestAnimationFrame(() => input.focus()));
</script>

<section class="container">
	<header class="app-window-drag-handle">guest: zsh</header>
	<div class="screen" bind:this={screen}>
		<div role="log">
			<pre>Type "help" to see the commands.</pre>
			{#each lines as line}
				<pre>{line.prompt} {line.command}{line.output && `\n${line.output}`}</pre>
			{/each}
		</div>
		<form onsubmit={submit}>
			<label for="terminal-input">{prompt}</label>
			<input id="terminal-input" bind:this={input} bind:value={typed} onkeydown={recall} autocomplete="off" autocapitalize="off" spellcheck="false" />
		</form>
	</div>
</section>

<style>
	.container {
		display: grid;
		grid-template-rows: 2.75rem 1fr;

		overflow: hidden;

		border-radius: inherit;

		background-color: hsla(240, 6%, 12%, 0.94);
		color: #f2f2f2;
	}

	header {
		display: grid;
		place-items: center;

		background-color: hsla(0, 0%, 100%, 0.08);

		font-size: 0.85rem;
		font-weight: 600;
	}

	.screen {
		overflow: auto;
		padding: 0.6rem 0.8rem;
	}

	pre,
	form,
	input {
		font-family: ui-monospace, Menlo, Consolas, monospace;
		font-size: 0.82rem;
		line-height: 1.5;
	}

	pre {
		overflow-wrap: anywhere;
		white-space: pre-wrap;
	}

	form {
		display: flex;
		gap: 0.6em;
	}

	label {
		white-space: nowrap;
	}

	input {
		flex: 1;
		min-width: 0;
		padding: 0;

		border: 0;

		background: none;
		color: inherit;

		cursor: text;

		&:focus-visible {
			box-shadow: none;
		}
	}
</style>
