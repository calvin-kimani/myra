<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext, onMount } from 'svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import { Play, Pause, Square, Clock } from '@lucide/svelte';
	import { nanoid } from 'nanoid';
	import type { Task } from '$lib/types';

	interface Props {
		class?: string;
		task?: Task; // Optional for subtask context
	}

	let { class: className, task: propTask }: Props = $props();

	const context = getContext<any>('task-item');
	const tasksContext = getTasksContext();

	const task = $derived(propTask || context.task);

	let elapsed = $state(0);
	let isRunning = $state(false);
	let targetDuration = $state(0);
	let showDurationInput = $state(false);
	let intervalId: number | null = null;

	// Initialize from task
	$effect(() => {
		elapsed = task.timer?.elapsed || 0;
		isRunning = task.timer?.isRunning || false;
		targetDuration = task.timer?.targetDuration || task.duration || 0;
	});

	// Get parent task to check timers
	const parentTask = $derived.by(() => {
		if (!task.parentId) return task;
		// Find parent task from all tasks
		for (const t of tasksContext._allTasks.values()) {
			if (t.id === task.parentId) return t;
		}
		return task;
	});

	const canStartTimer = $derived.by(() => {
		return !task.done && !tasksContext.isTimerRunningInTask(parentTask);
	});

	const formattedTime = $derived.by(() => {
		const totalSeconds = Math.floor(elapsed / 1000);
		const hours = Math.floor(totalSeconds / 3600);
		const minutes = Math.floor((totalSeconds % 3600) / 60);
		const seconds = totalSeconds % 60;

		if (hours > 0) {
			return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
		}
		return `${minutes}:${String(seconds).padStart(2, '0')}`;
	});

	const targetFormatted = $derived.by(() => {
		if (!targetDuration) return '';
		const hours = Math.floor(targetDuration / 60);
		const minutes = targetDuration % 60;
		if (hours > 0) {
			return `${hours}h ${minutes}m`;
		}
		return `${minutes}m`;
	});

	function startTimer() {
		if (!canStartTimer || task.done) return;

		isRunning = true;
		const startTime = Date.now() - elapsed;

		intervalId = window.setInterval(() => {
			elapsed = Date.now() - startTime;
		}, 100);

		tasksContext.updateTask(task.id!, {
			timer: {
				isRunning: true,
				startTime,
				elapsed,
				targetDuration
			}
		});
	}

	function pauseTimer() {
		isRunning = false;
		if (intervalId) {
			clearInterval(intervalId);
			intervalId = null;
		}

		tasksContext.updateTask(task.id!, {
			timer: {
				isRunning: false,
				elapsed,
				targetDuration
			}
		});
	}

	function stopTimer() {
		isRunning = false;
		if (intervalId) {
			clearInterval(intervalId);
			intervalId = null;
		}

		// Don't record time log if task is already done
		if (task.done) {
			tasksContext.updateTask(task.id!, {
				timer: {
					isRunning: false,
					elapsed: 0,
					targetDuration
				}
			});
			elapsed = 0;
			return;
		}

		// Record time log
		if (elapsed > 0) {
			const timeLog = {
				id: nanoid(),
				taskId: task.id!,
				taskName: task.name,
				startTime: Date.now() - elapsed,
				endTime: Date.now(),
				duration: elapsed,
				date: new Date().toISOString().split('T')[0]
			};

			const timeLogs = task.timeLogs || [];
			timeLogs.push(timeLog);

			tasksContext.updateTask(task.id!, {
				timer: {
					isRunning: false,
					elapsed: 0,
					targetDuration
				},
				timeLogs
			});

			elapsed = 0;
		}
	}

	function setDuration() {
		tasksContext.updateTask(task.id!, {
			timer: {
				...task.timer,
				targetDuration
			}
		});
		showDurationInput = false;
	}

	onMount(() => {
		// Resume timer if it was running
		if (task.timer?.isRunning) {
			const savedStartTime = task.timer.startTime || Date.now();
			elapsed = Date.now() - savedStartTime;
			isRunning = true;

			intervalId = window.setInterval(() => {
				elapsed = Date.now() - savedStartTime;
			}, 100);
		}

		return () => {
			if (intervalId) {
				clearInterval(intervalId);
			}
		};
	});
</script>

<div class={cn('flex items-center gap-2', className)}>
	{#if showDurationInput}
		<div class="flex items-center gap-1">
			<input
				type="number"
				bind:value={targetDuration}
				placeholder="min"
				min="1"
				class="test-sm w-16 rounded border border-border bg-background px-2 py-0.5"
				onclick={(e) => e.stopPropagation()}
			/>
			<button
				type="button"
				onclick={(e) => {
					e.stopPropagation();
					setDuration();
				}}
				class="test-sm rounded bg-primary px-2 py-0.5 text-primary-foreground"
			>
				Set
			</button>
		</div>
	{:else}
		<div class="flex">
			<span class="test-sm font-mono tabular-nums">{formattedTime}</span>
			{#if targetDuration > 0}
				<span class="test-sm text-muted-foreground">/{targetFormatted}</span>
			{/if}
		</div>

		<div class="flex gap-1">
			{#if !targetDuration && !isRunning}
				<button
					type="button"
					onclick={(e) => {
						e.stopPropagation();
						showDurationInput = true;
					}}
					class="rounded p-0.5 text-muted-foreground hover:bg-muted"
					title="Set duration"
				>
					<Clock class="h-4 w-4" />
				</button>
			{/if}

			{#if !isRunning}
				<button
					type="button"
					onclick={(e) => {
						e.stopPropagation();
						startTimer();
					}}
					disabled={!canStartTimer}
					class="rounded p-0.5 text-success hover:bg-success/10 disabled:cursor-not-allowed disabled:opacity-50"
					title={task.done ? 'Task is completed' : canStartTimer ? 'Start timer' : 'Another timer is running'}
				>
					<Play class="h-4 w-4" />
				</button>
			{:else}
				<button
					type="button"
					onclick={(e) => {
						e.stopPropagation();
						pauseTimer();
					}}
					class="rounded p-0.5 text-warning hover:bg-warning/10"
					title="Pause timer"
				>
					<Pause class="h-4 w-4" />
				</button>
			{/if}

			{#if elapsed > 0}
				<button
					type="button"
					onclick={(e) => {
						e.stopPropagation();
						stopTimer();
					}}
					class="rounded p-0.5 text-destructive hover:bg-destructive/10"
					title={task.done ? 'Stop timer (no time will be logged for completed tasks)' : 'Stop and log time'}
				>
					<Square class="h-4 w-4" />
				</button>
			{/if}
		</div>
	{/if}
</div>
