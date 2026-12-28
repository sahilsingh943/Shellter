<script lang="ts">
	import { format } from 'date-fns';
	import { create_interval } from '🍎/state/interval.svelte';

	const time = create_interval(1000);
</script>

<time><span>{format(time.value, 'EEE MMM d')}&nbsp; </span>{format(time.value, 'h:mm aa')}</time>

<style>
	time {
		margin: 0 0.75rem 0 0.5rem;

		white-space: nowrap;
	}

	@media (max-width: 600px) {
		span {
			display: none;
		}
	}
</style>
