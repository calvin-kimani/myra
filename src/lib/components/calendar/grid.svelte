<script lang="ts">
	import { cn } from '$lib/utils';
	import { getCalendarContext } from '$lib/contexts/calendar-context.svelte';
	import { DAYS, getDaysInMonth, getFirstDayOfMonth } from '$lib/utils/calendar';
	import Day from './day.svelte';

	interface Props {
		class?: string;
		minified?: boolean;
	}

	let { class: className, minified = false }: Props = $props();

	const context = getCalendarContext();

	let daysInMonth = $derived.by(() => getDaysInMonth(context.year, context.month));
	let firstDayOfMonth = $derived.by(() => getFirstDayOfMonth(context.year, context.month));
</script>

<div
	class={cn('grid grid-cols-7', minified ? 'h-fit w-fit gap-1 text-[10px]' : 'text-sm', className)}
>
	<!-- Day headers -->
	{#each DAYS as day}
		<div class={cn('text-center font-semibold', minified ? 'p-1' : 'p-2', className)}>
			{minified ? day.charAt(0) : day}
		</div>
	{/each}

	<!-- Days -->
	{#each Array(daysInMonth) as _, index}
		<Day
			day={index + 1}
			{minified}
			style={index === 0 ? `grid-column: ${firstDayOfMonth + 1} / span 1` : ''}
		/>
	{/each}
</div>
