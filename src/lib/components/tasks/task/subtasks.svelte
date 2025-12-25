<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import { Plus } from '@lucide/svelte';
	import Overlay from '$lib/components/ui/overlay.svelte';
	import NewTaskForm from '$lib/forms/new-task-form.svelte';
	import Timer from './timer.svelte';
	import type { Task } from '$lib/types';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('task-item');
	const tasksContext = getTasksContext();

	let isOpen = $state(false);

	const subtasks = $derived(context.task.subtasks || []);
	const totalDuration = $derived.by(() => {
		if (!subtasks.length) return context.task.duration || 0;
		return subtasks.reduce((sum: number, st: Task) => sum + (st.duration || 0), 0);
	});

	function toggleSubtask(subtaskId: string) {
		const subtask = subtasks.find((st: Task) => st.id === subtaskId);
		if (!subtask) return;

		const updatedSubtasks = subtasks.map((st: Task) =>
			st.id === subtaskId ? { ...st, done: !st.done } : st
		);

		// Check if all subtasks are done
		const allSubtasksDone = updatedSubtasks.every((st: Task) => st.done);

		tasksContext.updateTask(context.task.id, {
			subtasks: updatedSubtasks,
			done: allSubtasksDone
		});
	}

	function deleteSubtask(subtaskId: string) {
		const updatedSubtasks = subtasks.filter((st: Task) => st.id !== subtaskId);

		// Check if all remaining subtasks are done
		const allSubtasksDone =
			updatedSubtasks.length > 0 ? updatedSubtasks.every((st: Task) => st.done) : false;

		tasksContext.updateTask(context.task.id, {
			subtasks: updatedSubtasks,
			done: allSubtasksDone
		});
	}

	function handleAddSubtask() {
		isOpen = true;
	}

	function handleClose() {
		isOpen = false;
	}
</script>

<div class={cn('border-t p-2 px-4', className)}>
	<div class="mb-2 flex items-center justify-between">
		<span class="text-sm font-bold text-muted-foreground">
			Subtasks {#if totalDuration > 0}({totalDuration}min){/if}
		</span>
		<button
			type="button"
			onclick={handleAddSubtask}
			class="flex items-center gap-1 text-xs text-primary hover:text-primary/80"
		>
			<Plus class="h-4 w-4" />
			Add
		</button>
	</div>

	{#if subtasks.length > 0}
		<ul class="space-y-2">
			{#each subtasks as subtask (subtask.id)}
				<li class="flex flex-col gap-1 rounded border border-border p-2">
					<div class="flex items-center gap-2 text-sm">
						<input
							type="checkbox"
							checked={subtask.done}
							onchange={() => toggleSubtask(subtask.id!)}
							class="h-4 w-4 cursor-pointer rounded border-border text-success focus:ring-2 focus:ring-success focus:ring-offset-0"
						/>
						<span class={cn('flex-1', subtask.done && 'text-muted-foreground line-through')}>
							{subtask.name}
							{#if subtask.duration}
								<span class="text-xs text-muted-foreground">({subtask.duration}min)</span>
							{/if}
						</span>
						<button
							type="button"
							onclick={() => deleteSubtask(subtask.id!)}
							class="text-destructive hover:text-destructive/80"
						>
							×
						</button>
					</div>
					<Timer task={subtask} class="pl-6" />
				</li>
			{/each}
		</ul>
	{/if}
</div>

<Overlay bind:open={isOpen} onClose={handleClose}>
	<div class="mx-auto mt-20 max-w-md border bg-card p-4 shadow-lg">
		<h2 class="mb-4! text-xl font-bold">Add Subtask</h2>
		<NewTaskForm parentId={context.task.id} onSubmit={handleClose} />
	</div>
</Overlay>
