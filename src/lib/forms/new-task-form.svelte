<script lang="ts">
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import type { RepeatType } from '$lib/types';

	interface Props {
		onSubmit?: () => void;
		parentId?: string;
	}

	let { onSubmit, parentId }: Props = $props();

	const tasksContext = getTasksContext();

	let name = $state('');
	let description = $state('');
	let duration = $state<number | undefined>(undefined);
	let repeatType = $state<RepeatType>('none');
	let repeatInterval = $state(1);
	let repeatEndDate = $state('');

	// Set default date/time to 1 hour from now
	const now = new Date();
	const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);

	let date = $state(oneHourLater.toISOString().split('T')[0]);
	let time = $state(oneHourLater.toTimeString().slice(0, 5));

	function reset() {
		// Reset form
		name = '';
		description = '';
		duration = undefined;
		repeatType = 'none';
		repeatInterval = 1;
		repeatEndDate = '';

		date = oneHourLater.toISOString().split('T')[0];
		time = oneHourLater.toTimeString().slice(0, 5);
	}

	function handleSubmit() {
		if (!name || !date || !time) {
			return;
		}

		const dateTime = new Date(`${date}T${time}`);

		const task: any = {
			name,
			description,
			date: dateTime,
			duration,
			parentId
		};

		if (repeatType !== 'none') {
			task.repeat = {
				type: repeatType,
				interval: repeatInterval,
				endDate: repeatEndDate || undefined
			};
		}

		tasksContext.addTask(task);

		reset();
		onSubmit?.();
	}
</script>

<div class="grid gap-4">
	<div>
		<label for="task-name" class="mb-1 block text-sm font-medium">Title</label>
		<input
			id="task-name"
			type="text"
			bind:value={name}
			placeholder="Enter task title"
			required
			class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
		/>
	</div>

	<div>
		<label for="task-description" class="mb-1 block text-sm font-medium">Description</label>
		<textarea
			id="task-description"
			bind:value={description}
			placeholder="Add details about this task"
			rows="3"
			class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
		></textarea>
	</div>

	<div class="grid grid-cols-2 gap-4">
		<div>
			<label for="task-date" class="mb-1 block text-sm font-medium">Date</label>
			<input
				id="task-date"
				type="date"
				bind:value={date}
				required
				class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
			/>
		</div>

		<div>
			<label for="task-time" class="mb-1 block text-sm font-medium">Time</label>
			<input
				id="task-time"
				type="time"
				bind:value={time}
				required
				class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
			/>
		</div>
	</div>

	<div>
		<label for="task-duration" class="mb-1 block text-sm font-medium">Duration (minutes)</label>
		<input
			id="task-duration"
			type="number"
			bind:value={duration}
			placeholder="Optional"
			min="1"
			class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
		/>
	</div>

	<div>
		<label for="task-repeat" class="mb-1 block text-sm font-medium">Repeat</label>
		<select
			id="task-repeat"
			bind:value={repeatType}
			class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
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
				<label for="task-repeat-interval" class="mb-1 block text-sm font-medium">Every</label>
				<input
					id="task-repeat-interval"
					type="number"
					bind:value={repeatInterval}
					min="1"
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
				/>
			</div>

			<div>
				<label for="task-repeat-end" class="mb-1 block text-sm font-medium">Until (optional)</label>
				<input
					id="task-repeat-end"
					type="date"
					bind:value={repeatEndDate}
					class="w-full rounded border border-border bg-background px-3 py-2 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
				/>
			</div>
		</div>
	{/if}

	<div class="flex gap-2">
		<button
			type="button"
			onclick={handleSubmit}
			class="flex-1 rounded bg-primary px-4 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
		>
			Add Task
		</button>
	</div>
</div>
