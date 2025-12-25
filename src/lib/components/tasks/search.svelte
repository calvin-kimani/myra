<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('tasks-ui');
</script>

<input
	type="search"
	bind:value={context.searchTerm}
	placeholder="Search tasks..."
	class={cn(
		'rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
		className
	)}
/>
