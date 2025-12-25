<script lang="ts">
	import { cn } from '$lib/utils';
	import { setContext, type Snippet } from 'svelte';
	import { setCalendarContext } from '$lib/contexts/calendar-context.svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';

	interface Props {
		children: Snippet;
		class?: string;
		year?: number;
		month?: number;
		multiSelect?: boolean;
	}

	let { class: className, children, year, month, multiSelect = false }: Props = $props();

	const calendarContext = setCalendarContext(year, month);
	const tasksContext = getTasksContext();

	// Update multi-select mode
	$effect(() => {
		calendarContext.multiSelect = multiSelect;
	});

	// Sync calendar selection with tasks date range changes
	$effect(() => {
		if (tasksContext._useRange && tasksContext._startDate && tasksContext._endDate) {
			// Update calendar selection based on date range
			const start = new Date(tasksContext._startDate);
			const end = new Date(tasksContext._endDate);
			const selected: string[] = [];

			for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
				selected.push(d.toISOString().split('T')[0]);
			}

			calendarContext.selectedDates = selected;
		}
	});

	// Provide UI context for child components
	setContext('calendar-ui', {
		selectDate(day: number) {
			const dateKey = calendarContext.getDateKey(day);
			calendarContext.toggleDate(dateKey);

			// Update tasks context based on selection mode
			if (calendarContext.multiSelect) {
				// Set date range from selected dates
				const sorted = [...calendarContext.selectedDates].sort();
				if (sorted.length > 0) {
					tasksContext._startDate = sorted[0];
					tasksContext._endDate = sorted[sorted.length - 1];
					tasksContext._useRange = true;
				}
			} else {
				// Single date mode
				tasksContext._selectedDate = dateKey;
				tasksContext._useRange = false;
			}
		},
		getTaskCountForDay(day: number): number {
			const dateKey = calendarContext.getDateKey(day);
			const tasks = tasksContext._filteredTasks.get(dateKey);
			return tasks?.length ?? 0;
		}
	});
</script>

<div class={cn(className)}>
	{@render children()}
</div>
