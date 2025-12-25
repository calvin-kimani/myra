<script lang="ts">
	import { capitalize, cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import Done from './done.svelte';
	import Edit from './edit.svelte';
	import Delete from './delete.svelte';
	import Duration from './duration.svelte';
	import Timer from './timer.svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('task-item');

	const hasSubtasks = $derived((context.task.subtasks?.length || 0) > 0);
	const doneSubtasks = $derived(context.task.subtasks?.filter((st: any) => st.done).length || 0);
	const totalSubtasks = $derived(context.task.subtasks?.length || 0);
</script>

<summary
	class={cn(
		'flex cursor-pointer list-none flex-col gap-2 p-2 px-4 sm:flex-row sm:flex-nowrap sm:items-start sm:justify-between',
		className
	)}
>
	<div class="flex flex-wrap items-center gap-2 sm:gap-4">
		<h3 class="font-bold normal-case">
			{capitalize(context.task.name)}
		</h3>
		{#if !hasSubtasks}
			<Timer class="px-0! pb-0!" />
		{/if}

		{#if hasSubtasks}
			<span class="text-muted-foreground">
				({doneSubtasks}/{totalSubtasks})
			</span>
		{/if}
		{#if context.task.repeat && context.task.repeat.type !== 'none'}
			<span class="text-xs text-muted-foreground">
				Repeats {context.task.repeat.type}
				{#if context.task.repeat.interval && context.task.repeat.interval > 1}
					every {context.task.repeat.interval}
				{/if}
			</span>
		{/if}
	</div>

	<div class="flex items-center justify-between sm:gap-4">
		<Duration />

		<section class="flex items-center gap-2 sm:gap-4">
			<Delete />
			<Edit />
			<Done />
		</section>
	</div>
</summary>
