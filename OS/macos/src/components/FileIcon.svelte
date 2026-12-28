<script lang="ts">
	import type { Entry } from '🍎/helpers/files.ts';

	const { entry }: { entry: Entry } = $props();
</script>

{#if entry.kind === 'picture'}
	<img src={entry.src} alt="" draggable="false" />
{:else}
	<svg viewBox="0 0 64 56" aria-hidden="true">
		{#if entry.kind === 'folder'}
			<path d="M4 10a4 4 0 0 1 4-4h15l6 6h27a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#3ba4e8" />
			<path d="M4 20h56v26a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#6cc4f8" />
		{:else}
			<path d="M14 4h26l12 12v34a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2z" fill="#fff" stroke="#c3c6cc" />
			<path d="M40 4v12h12z" fill="#dfe2e7" />
			<path d="M20 24h24M20 31h24M20 38h15" stroke="#9aa0a8" stroke-width="2" />
		{/if}
	</svg>
{/if}

<style>
	svg,
	img {
		display: block;
		width: 4rem;
		height: 3.5rem;
	}

	img {
		object-fit: cover;
		border: 3px solid #fff;
		border-radius: 0.3rem;
		box-shadow: 0 1px 4px hsla(0, 0%, 0%, 0.35);
	}
</style>
