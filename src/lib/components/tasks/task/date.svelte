<script lang="ts">
	import { cn, relativeDate } from '$lib/utils';
	import { getContext } from 'svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('task-item');

	const dateOnly = $derived(context.task.date.split('T')[0]);
</script>

<div class="px-4 pb-4">
	<time datetime={context.task.date} class={cn('text-xs text-muted-foreground', className)}>
		{relativeDate(dateOnly)}
	</time>
</div>
