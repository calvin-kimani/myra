<script lang="ts">
	import { cn } from '$lib/utils';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import Gauge from './gauge.svelte';
	import type { Task } from '$lib/types';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const tasksContext = getTasksContext();

	// Function to count all tasks including subtasks
	// If a task has subtasks, only count the subtasks, not the parent
	function countTasksRecursive(tasks: Task[]): {
		total: number;
		done: number;
	} {
		let total = 0;
		let done = 0;

		for (const task of tasks) {
			if (task.subtasks && task.subtasks.length > 0) {
				// Task has subtasks - only count the subtasks
				const subtaskCounts = countTasksRecursive(task.subtasks);
				total += subtaskCounts.total;
				done += subtaskCounts.done;
			} else {
				// Task has no subtasks - count it
				total++;
				if (task.done) done++;
			}
		}

		return { total, done };
	}

	const taskCounts = $derived.by(() => {
		const tasks = tasksContext._tasksForSelectedDate || [];
		return countTasksRecursive(tasks);
	});

	const totalTasks = $derived(taskCounts.total);
	const doneTasks = $derived(taskCounts.done);
	const completionPercentage = $derived(
		totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0
	);
</script>

<div class={cn('border p-4', className)}>
	<h2 class="mb-4! text-lg font-bold sm:text-xl">Overview</h2>

	<div class="flex items-center justify-around gap-4 sm:gap-8">
		<!-- Total Tasks -->
		<div class="flex flex-col items-center gap-2">
			<Gauge value={totalTasks} min={0} max={totalTasks} showValue={false} size={80} />
			<div class="text-center">
				<div class="text-lg font-bold sm:text-xl">{totalTasks}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Total Tasks</div>
			</div>
		</div>

		<!-- Completion Status -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={completionPercentage}
				min={0}
				max={100}
				unit="%"
				color="var(--color-success)"
				size={80}
			/>
			<div class="text-center">
				<div class="text-lg font-semibold sm:text-xl">
					{doneTasks}/{totalTasks}
				</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Completed</div>
			</div>
		</div>
	</div>
</div>
