<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import { Trash2 } from '@lucide/svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const context = getContext<any>('task-item');
	const tasksContext = getTasksContext();

	function handleDelete(e: MouseEvent) {
		e.stopPropagation();
		tasksContext.deleteTask(context.task.id);
	}
</script>

<button
	type="button"
	onclick={handleDelete}
	class={cn('text-destructive hover:text-destructive/80', className)}
	{...rest}
>
	<Trash2 class="h-4 w-4" />
</button>
