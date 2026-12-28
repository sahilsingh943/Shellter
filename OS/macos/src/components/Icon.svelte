<script module>
	const icons = {
		apple:
			'M12.94 10.75c0-1.47.65-2.58 2-3.39-.75-1.08-1.89-1.67-3.39-1.78-1.42-.12-2.97.82-3.54.82-.6 0-1.98-.78-3.06-.78C2.72 5.65.35 7.4.35 10.95q0 1.57.58 3.25c.51 1.47 2.36 5.07 4.29 5 1-.02 1.72-.71 3.03-.71 1.27 0 1.93.71 3.06.71 1.94-.02 3.61-3.3 4.1-4.77-2.61-1.23-2.47-3.6-2.47-3.68zM10.68 4.19c1.09-1.3.99-2.48.96-2.9-.97.06-2.08.66-2.72 1.4-.7.79-1.11 1.77-1.02 2.87 1.04.08 2-.45 2.78-1.37z',
		left: 'M12.5 4.5 7 10l5.5 5.5',
		right: 'M7.5 4.5 13 10l-5.5 5.5',
		check: 'm4.5 10.5 3.5 3.5 7.5-8',
		dark: 'M10 2.5a7.5 7.5 0 1 0 0 15zM10 2.5a7.5 7.5 0 1 1 0 15',
		motion: 'M3 6h8M3 10h5M3 14h8M11 6l4 4-4 4',
		plus: 'M10 4v12M4 10h12',
		home: 'M3.5 9 10 3.5 16.5 9v7.5h-4.5V12H8v4.5H3.5z',
	};
</script>

<script lang="ts">
	const { name }: { name: keyof typeof icons } = $props();
</script>

<svg
	viewBox={name === 'apple' ? '0 0 16 20' : '0 0 20 20'}
	width="1em"
	height="1em"
	aria-hidden="true"
	fill={name === 'apple' ? 'currentColor' : 'none'}
	stroke={name === 'apple' ? 'none' : 'currentColor'}
	stroke-width="1.8"
	stroke-linecap="round"
	stroke-linejoin="round"
>
	<path d={icons[name]} />
	{#if name === 'dark'}<path d="M10 2.5a7.5 7.5 0 0 0 0 15z" fill="currentColor" />{/if}
</svg>
