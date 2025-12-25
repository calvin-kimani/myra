<script lang="ts">
	import { cn } from '$lib/utils';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import Gauge from './gauge.svelte';
	import type { Task, TimeLog } from '$lib/types';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const tasksContext = getTasksContext();

	// Count all tasks recursively (only leaf tasks)
	function countAllTasksRecursive(tasks: Task[]): {
		total: number;
		done: number;
	} {
		let total = 0;
		let done = 0;

		for (const task of tasks) {
			if (task.subtasks && task.subtasks.length > 0) {
				const subtaskCounts = countAllTasksRecursive(task.subtasks);
				total += subtaskCounts.total;
				done += subtaskCounts.done;
			} else {
				total++;
				if (task.done) done++;
			}
		}

		return { total, done };
	}

	// Collect all time logs
	function collectAllTimeLogs(tasks: Task[]): TimeLog[] {
		const logs: TimeLog[] = [];

		for (const task of tasks) {
			if (task.timeLogs && task.timeLogs.length > 0) {
				logs.push(...task.timeLogs);
			}

			if (task.subtasks) {
				logs.push(...collectAllTimeLogs(task.subtasks));
			}
		}

		return logs;
	}

	// Calculate all stats
	const stats = $derived.by(() => {
		const allTasks = Array.from(tasksContext._allTasks.values());
		const taskCounts = countAllTasksRecursive(allTasks);
		const allLogs = collectAllTimeLogs(allTasks);
		const totalTime = allLogs.reduce((sum, log) => sum + log.duration, 0);

		return {
			totalTasks: taskCounts.total,
			completedTasks: taskCounts.done,
			unfinishedTasks: taskCounts.total - taskCounts.done,
			completionRate:
				taskCounts.total > 0 ? Math.round((taskCounts.done / taskCounts.total) * 100) : 0,
			totalSessions: allLogs.length,
			totalTimeLogged: totalTime
		};
	});

	function formatDuration(ms: number): string {
		const totalSeconds = Math.floor(ms / 1000);
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);

		if (hours > 0) {
			return `${hours}h ${minutes}m`;
		}
		return `${minutes}m`;
	}

	// Calculate max values for gauges
	const maxTasks = $derived(Math.max(stats.totalTasks, 10));
	const maxSessions = $derived(Math.max(stats.totalSessions, 10));
	const maxTimeHours = $derived(Math.max(Math.ceil(stats.totalTimeLogged / (1000 * 60 * 60)), 10));
</script>

<div class={cn('border border-border bg-card p-4', className)}>
	<h2 class="mb-4! text-lg font-bold sm:mb-6 sm:text-xl">Statistics</h2>

	<div class="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
		<!-- Total Tasks -->
		<div class="flex flex-col items-center gap-2">
			<Gauge value={stats.totalTasks} min={0} max={maxTasks} showValue={false} size={80} />
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{stats.totalTasks}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Total Tasks</div>
			</div>
		</div>

		<!-- Completed Tasks -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={stats.completedTasks}
				min={0}
				max={maxTasks}
				showValue={false}
				size={80}
				color="var(--color-success)"
			/>
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{stats.completedTasks}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Completed</div>
			</div>
		</div>

		<!-- Unfinished Tasks -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={stats.unfinishedTasks}
				min={0}
				max={maxTasks}
				showValue={false}
				size={80}
				color="var(--color-warning)"
			/>
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{stats.unfinishedTasks}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Unfinished</div>
			</div>
		</div>

		<!-- Completion Rate -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={stats.completionRate}
				min={0}
				max={100}
				unit="%"
				size={80}
				color="var(--color-success)"
			/>
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{stats.completionRate}%</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Completion Rate</div>
			</div>
		</div>

		<!-- Total Sessions -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={stats.totalSessions}
				min={0}
				max={maxSessions}
				showValue={false}
				size={80}
				color="var(--color-primary)"
			/>
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{stats.totalSessions}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Total Sessions</div>
			</div>
		</div>

		<!-- Total Time Logged -->
		<div class="flex flex-col items-center gap-2">
			<Gauge
				value={Math.floor(stats.totalTimeLogged / (1000 * 60 * 60))}
				min={0}
				max={maxTimeHours}
				unit="h"
				size={80}
				color="var(--color-primary)"
			/>
			<div class="text-center">
				<div class="text-xl font-bold sm:text-2xl">{formatDuration(stats.totalTimeLogged)}</div>
				<div class="text-xs text-muted-foreground sm:text-sm">Time Logged</div>
			</div>
		</div>
	</div>
</div>
