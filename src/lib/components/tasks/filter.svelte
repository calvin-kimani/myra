<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';

	interface Props {
		class?: string;
		range?: boolean;
	}

	let { class: className, range = false }: Props = $props();

	const context = getContext<any>('tasks-ui');

	// Update useRange when either date changes
	$effect(() => {
		if (range && (context.startDate || context.endDate)) {
			context.useRange = true;
		} else if (!range) {
			context.useRange = false;
		}
	});
</script>

{#if range}
	<div class={cn('flex items-center gap-2', className)}>
		<input
			type="date"
			bind:value={context.startDate}
			class="flex-1 rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
		/>
		<span class="text-sm text-muted-foreground">to</span>
		<input
			type="date"
			bind:value={context.endDate}
			class="flex-1 rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
		/>
	</div>
{:else}
	<input
		type="date"
		bind:value={context.selectedDate}
		class={cn(
			'rounded border border-border bg-background px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
			className
		)}
	/>
{/if}
