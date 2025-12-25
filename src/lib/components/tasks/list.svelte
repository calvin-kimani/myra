<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import * as Task from './task';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('tasks-ui');
</script>

<ul class={cn('flex flex-col gap-2', className)}>
	{#each context.tasksForSelectedDate as task}
		<Task.Root {task}>
			<Task.Title />
			<Task.Description />
			<Task.Subtasks />
		</Task.Root>
	{:else}
		<p class="py-8 text-center text-sm text-muted-foreground">No tasks for this date</p>
	{/each}
</ul>
