<script lang="ts">
	import { cn } from '$lib/utils';
	import { getContext } from 'svelte';
	import { slide } from 'svelte/transition';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	const context = getContext<any>('task-item');
</script>

{#if context.task.description}
	<p class={cn('p-2 px-4 text-sm leading-relaxed font-semibold', className)}>
		{context.task.description}
	</p>
{/if}
