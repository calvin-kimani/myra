<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import Overlay from '$lib/components/ui/overlay.svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';
	import type { RepeatType } from '$lib/types';

	interface Props extends HTMLButtonAttributes {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const taskContext = getContext<any>('task-item');
	const tasksContext = getTasksContext();

	let isOpen = $state(false);
	let name = $state(taskContext.task.name);
	let description = $state(taskContext.task.description || '');
	let date = $state('');
	let time = $state('');
	let duration = $state<number | undefined>(taskContext.task.duration);
	let repeatType = $state<RepeatType>(taskContext.task.repeat?.type || 'none');
	let repeatInterval = $state(taskContext.task.repeat?.interval || 1);
	let repeatEndDate = $state(taskContext.task.repeat?.endDate || '');

	// Parse the task date when opening
	$effect(() => {
		if (isOpen && taskContext.task.date) {
			const taskDate = new Date(taskContext.task.date);
			date = taskDate.toISOString().split('T')[0];
			time = taskDate.toTimeString().slice(0, 5);
		}
	});

	function handleOpen(e: MouseEvent) {
		e.stopPropagation();

		name = taskContext.task.name;
		description = taskContext.task.description || '';
		duration = taskContext.task.duration;
		repeatType = taskContext.task.repeat?.type || 'none';
		repeatInterval = taskContext.task.repeat?.interval || 1;
		repeatEndDate = taskContext.task.repeat?.endDate || '';
		isOpen = true;
	}

	function handleClose() {
		isOpen = false;
	}

	function handleSubmit() {
		if (!name || !date || !time) {
			return;
		}

		const dateTime = new Date(`${date}T${time}`);

		const updates: any = {
			name,
			description,
			date: dateTime,
			duration
		};

		if (repeatType !== 'none') {
			updates.repeat = {
				type: repeatType,
				interval: repeatInterval,
				endDate: repeatEndDate || undefined
			};
		} else {
			updates.repeat = undefined;
		}

		tasksContext.updateTask(taskContext.task.id, updates);

		handleClose();
	}
</script>

<button type="button" onclick={handleOpen} class={cn('text-sm hover:text-primary', className)} {...rest}>
	Edit
</button>

<Overlay bind:open={isOpen} onClose={handleClose}>
	<div class="mx-auto mt-20 max-w-md rounded-lg bg-card p-6 shadow-lg">
		<h2 class="mb-4 text-xl font-bold">Edit Task</h2>
		<div class="grid gap-4">
			<div>
				<label for="edit-task-name" class="mb-1 block text-sm font-medium">Title</label>
				<input
					id="edit-task-name"
					type="text"
					bind:value={name}
					placeholder="Enter task title"
					required
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
				/>
			</div>

			<div>
				<label for="edit-task-description" class="mb-1 block text-sm font-medium"
					>Description</label
				>
				<textarea
					id="edit-task-description"
					bind:value={description}
					placeholder="Add details about this task"
					rows="3"
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
				></textarea>
			</div>

			<div class="grid grid-cols-2 gap-4">
				<div>
					<label for="edit-task-date" class="mb-1 block text-sm font-medium">Date</label>
					<input
						id="edit-task-date"
						type="date"
						bind:value={date}
						required
						class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
					/>
				</div>

				<div>
					<label for="edit-task-time" class="mb-1 block text-sm font-medium">Time</label>
					<input
						id="edit-task-time"
						type="time"
						bind:value={time}
						required
						class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
					/>
				</div>
			</div>

			<div>
				<label for="edit-task-duration" class="mb-1 block text-sm font-medium"
					>Duration (minutes)</label
				>
				<input
					id="edit-task-duration"
					type="number"
					bind:value={duration}
					placeholder="Optional"
					min="1"
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
				/>
			</div>

			<div>
				<label for="edit-task-repeat" class="mb-1 block text-sm font-medium">Repeat</label>
				<select
					id="edit-task-repeat"
					bind:value={repeatType}
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
				>
					<option value="none">Does not repeat</option>
					<option value="daily">Daily</option>
					<option value="weekly">Weekly</option>
					<option value="monthly">Monthly</option>
					<option value="yearly">Yearly</option>
				</select>
			</div>

			{#if repeatType !== 'none'}
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label for="edit-task-repeat-interval" class="mb-1 block text-sm font-medium"
							>Every</label
						>
						<input
							id="edit-task-repeat-interval"
							type="number"
							bind:value={repeatInterval}
							min="1"
							class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>
					</div>

					<div>
						<label for="edit-task-repeat-end" class="mb-1 block text-sm font-medium"
							>Until (optional)</label
						>
						<input
							id="edit-task-repeat-end"
							type="date"
							bind:value={repeatEndDate}
							class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
						/>
					</div>
				</div>
			{/if}

			<div class="flex gap-2">
				<button
					type="button"
					onclick={handleClose}
					class="flex-1 rounded border border-border px-4 py-2 font-semibold transition-colors hover:bg-muted"
				>
					Cancel
				</button>
				<button
					type="button"
					onclick={handleSubmit}
					class="flex-1 rounded bg-primary px-4 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
				>
					Save Changes
				</button>
			</div>
		</div>
	</div>
</Overlay>
