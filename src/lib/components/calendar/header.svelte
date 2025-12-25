<script lang="ts">
	import { cn } from '$lib/utils';
	import { getCalendarContext } from '$lib/contexts/calendar-context.svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getCalendarContext();

	const monthNames = [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	];
</script>

<h2 class={cn('text-lg font-bold', className)}>
	{monthNames[context.month - 1]}
	{context.year}
</h2>
