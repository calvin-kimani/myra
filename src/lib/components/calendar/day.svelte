<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { getCalendarContext } from '$lib/contexts/calendar-context.svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';

	interface Props {
		day: number;
		class?: string;
		style?: string;
		minified?: boolean;
	}

	let { day, class: className, style, minified = false }: Props = $props();

	const calendarContext = getCalendarContext();
	const tasksContext = getTasksContext();
	const uiContext = getContext<any>('calendar-ui');

	const taskCount = $derived.by(() => uiContext.getTaskCountForDay(day));

	const isSelected = $derived.by(() => {
		const dayDate = calendarContext.getDateKey(day);
		return calendarContext.isDateSelected(dayDate);
	});

	const isToday = $derived.by(() => {
		const today = new Date();
		const year = today.getFullYear();
		const month = String(today.getMonth() + 1).padStart(2, '0');
		const date = String(today.getDate()).padStart(2, '0');
		const todayKey = `${year}-${month}-${date}`;

		const dayDate = calendarContext.getDateKey(day);
		return dayDate === todayKey;
	});

	function handleClick() {
		uiContext.selectDate(day);
	}
</script>

<button
	type="button"
	onclick={handleClick}
	{style}
	class={cn(
		'cursor-pointer border border-transparent transition-colors duration-100 hover:border hover:bg-hover',
		minified ? 'p-1 text-center' : 'min-h-20 p-4 text-left',
		isSelected && 'bg-primary text-primary-foreground hover:bg-primary/80!',
		isToday && !isSelected && 'bg-accent/10 border-accent',
		className
	)}
>
	<div class={cn(minified && 'text-center font-bold')}>{day}</div>

	{#if taskCount > 0 && !minified}
		<div>
			{taskCount}
			{taskCount === 1 ? 'task' : 'tasks'}
		</div>
	{/if}

	{#if taskCount > 0 && minified}
		<div class="mt-1 flex justify-center">
			<div class="h-1 w-1 rounded-full bg-primary"></div>
		</div>
	{/if}
</button>
