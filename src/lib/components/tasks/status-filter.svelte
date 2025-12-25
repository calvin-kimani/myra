<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('tasks-ui');

	type StatusFilter = 'all' | 'pending' | 'done';
	let selected: StatusFilter = $state('all');

	$effect(() => {
		context.statusFilter = selected;
	});
</script>

<div class={cn('flex items-center gap-2', className)}>
	<button
		type="button"
		onclick={() => (selected = 'all')}
		class={cn(
			'rounded px-3 py-1 text-sm font-medium transition-colors',
			selected === 'all' ? 'bg-primary text-primary-foreground' : 'hover:bg-muted'
		)}
	>
		All
	</button>
	<button
		type="button"
		onclick={() => (selected = 'pending')}
		class={cn(
			'rounded px-3 py-1 text-sm font-medium transition-colors',
			selected === 'pending' ? 'bg-warning text-warning-foreground' : 'hover:bg-muted'
		)}
	>
		Pending
	</button>
	<button
		type="button"
		onclick={() => (selected = 'done')}
		class={cn(
			'rounded px-3 py-1 text-sm font-medium transition-colors',
			selected === 'done' ? 'bg-success text-success-foreground' : 'hover:bg-muted'
		)}
	>
		Done
	</button>
</div>
