<script lang="ts">
	import { cn } from '$lib/utils';
	import { setContext, type Snippet } from 'svelte';
	import type { Task } from '$lib/types';

	interface Props {
		task: Task;
		children: Snippet;
		class?: string;
	}

	let { task, children, class: className }: Props = $props();

	setContext('task-item', {
		get task() {
			return task;
		}
	});
</script>

<details
	class={cn(
		'border border-border bg-card transition-colors hover:bg-muted',
		task.done && 'bg-muted/50 opacity-75',
		className
	)}
>
	{@render children()}
</details>
