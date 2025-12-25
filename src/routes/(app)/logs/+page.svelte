<script lang="ts">
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import type { TimeLog } from '$lib/types';
	import { cn } from '$lib/utils';
	import { SvelteMap } from 'svelte/reactivity';

	const tasksContext = getTasksContext();

	// Collect all time logs from all tasks
	const allTimeLogs = $derived.by(() => {
		const logs: TimeLog[] = [];

		for (const task of tasksContext._allTasks.values()) {
			if (task.timeLogs && task.timeLogs.length > 0) {
				logs.push(...task.timeLogs);
			}

			// Also check subtasks
			if (task.subtasks) {
				for (const subtask of task.subtasks) {
					if (subtask.timeLogs && subtask.timeLogs.length > 0) {
						logs.push(...subtask.timeLogs);
					}
				}
			}
		}

		// Sort by date (newest first)
		return logs.sort((a, b) => b.endTime - a.endTime);
	});

	// Group logs by date
	const logsByDate = $derived.by(() => {
		const grouped = new SvelteMap<string, TimeLog[]>();

		for (const log of allTimeLogs) {
			if (!grouped.has(log.date)) {
				grouped.set(log.date, []);
			}
			grouped.get(log.date)!.push(log);
		}

		return grouped;
	});

	// Calculate total time logged
	const totalTimeLogged = $derived.by(() => {
		return allTimeLogs.reduce((sum, log) => sum + log.duration, 0);
	});

	function formatDuration(ms: number): string {
		const totalSeconds = Math.floor(ms / 1000);
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;

		if (hours > 0) {
			return `${hours}h ${minutes}m ${seconds}s`;
		}
		if (minutes > 0) {
			return `${minutes}m ${seconds}s`;
		}
		return `${seconds}s`;
	}

	function formatTime(timestamp: number): string {
		return new Date(timestamp).toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit'
		});
	}

	function formatDate(dateStr: string): string {
		const date = new Date(dateStr);
		const today = new Date();
		const yesterday = new Date(today);
		yesterday.setDate(yesterday.getDate() - 1);

		if (date.toDateString() === today.toDateString()) {
			return 'Today';
		}
		if (date.toDateString() === yesterday.toDateString()) {
			return 'Yesterday';
		}

		return date.toLocaleDateString('en-US', {
			weekday: 'long',
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		});
	}
</script>

<div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-6 overflow-hidden p-2 sm:p-4">
	<nav class="flex flex-col items-start gap-2 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-4">
		<div class="flex items-center gap-2 sm:gap-4">
			<a href="/" class="text-3xl font-bold leading-2 sm:text-4xl">MYRA</a>
			<span class="text-muted-foreground">/</span>
			<h1 class="text-xl font-bold sm:text-2xl">Time Logs</h1>
		</div>
		<div class="flex gap-4">
			<a href="/stats" class="text-sm text-primary hover:underline">Statistics</a>
		</div>
	</nav>

	<div class="flex flex-col gap-6 overflow-y-auto">
		<!-- Summary Card -->
		<div class="rounded-lg border border-border bg-card p-4 sm:p-6">
			<div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
				<div>
					<div class="text-sm text-muted-foreground">Total Time Logged</div>
					<div class="text-xl font-bold sm:text-2xl">{formatDuration(totalTimeLogged)}</div>
				</div>
				<div>
					<div class="text-sm text-muted-foreground">Total Sessions</div>
					<div class="text-xl font-bold sm:text-2xl">{allTimeLogs.length}</div>
				</div>
				<div>
					<div class="text-sm text-muted-foreground">Days Tracked</div>
					<div class="text-xl font-bold sm:text-2xl">{logsByDate.size}</div>
				</div>
			</div>
		</div>

		<!-- Time Logs List -->
		{#if allTimeLogs.length === 0}
			<div class="flex flex-col items-center justify-center gap-4 py-12">
				<div class="text-lg text-muted-foreground">No time logs yet</div>
				<div class="text-sm text-muted-foreground">
					Start a timer on a task to begin tracking your time
				</div>
			</div>
		{:else}
			{#each Array.from(logsByDate.entries()) as [date, logs] (date)}
				<div class="flex flex-col gap-4">
					<div class="sticky top-0 z-10 bg-background py-2">
						<h2 class="text-lg font-semibold sm:text-xl">{formatDate(date)}</h2>
						<div class="text-xs text-muted-foreground sm:text-sm">
							{logs.length} session{logs.length !== 1 ? 's' : ''} •
							{formatDuration(logs.reduce((sum, log) => sum + log.duration, 0))}
						</div>
					</div>

					<div class="space-y-3">
						{#each logs as log (log.id)}
							<div
								class="rounded-lg border border-border bg-card p-3 transition-colors hover:bg-muted sm:p-4"
							>
								<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
									<div class="flex-1">
										<div class="font-semibold">{log.taskName}</div>
										<div class="text-sm text-muted-foreground">
											{formatTime(log.startTime)} - {formatTime(log.endTime)}
										</div>
									</div>
									<div class="font-mono text-base font-semibold sm:text-lg">
										{formatDuration(log.duration)}
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/each}
		{/if}
	</div>
</div>
