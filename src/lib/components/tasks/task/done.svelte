<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends HTMLInputAttributes {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const taskContext = getContext<any>('task-item');
	const tasksContext = getTasksContext();

	const hasSubtasks = $derived(
		taskContext.task.subtasks && taskContext.task.subtasks.length > 0
	);

	function toggleDone(e: Event) {
		e.stopPropagation();

		// Don't allow manual toggle for tasks with subtasks
		if (hasSubtasks) return;

		tasksContext.updateTask(taskContext.task.id, {
			done: !taskContext.task.done
		});
	}
</script>

<input
	type="checkbox"
	checked={taskContext.task.done ?? false}
	onchange={toggleDone}
	disabled={hasSubtasks}
	title={hasSubtasks ? 'Complete all subtasks to mark this task as done' : ''}
	class={cn(
		'h-5 w-5 cursor-pointer rounded border-border text-success focus:ring-2 focus:ring-success focus:ring-offset-0',
		hasSubtasks && 'cursor-not-allowed opacity-50',
		className
	)}
	{...rest}
/>
