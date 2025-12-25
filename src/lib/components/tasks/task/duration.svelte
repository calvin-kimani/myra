<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import type { Task } from '$lib/types';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('task-item');

	const totalDuration = $derived.by(() => {
		const task = context.task;
		if (task.subtasks && task.subtasks.length > 0) {
			return task.subtasks.reduce((sum: number, st: Task) => sum + (st.duration || 0), 0);
		}
		return task.duration || 0;
	});
</script>

{#if totalDuration > 0}
	<span class={cn('text-xs text-muted-foreground', className)}>
		{totalDuration} min
	</span>
{/if}
