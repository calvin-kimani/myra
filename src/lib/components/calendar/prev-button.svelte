<script lang="ts">
	import { cn } from '$lib/utils';
	import { getCalendarContext } from '$lib/contexts/calendar-context.svelte';
	import { ChevronLeft } from '@lucide/svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		class?: string;
	}

	let { class: className, ...rest }: Props = $props();

	const context = getCalendarContext();
</script>

<button
	type="button"
	onclick={context.prevMonth}
	class={cn('rounded-full border p-1', className)}
	{...rest}
>
	<ChevronLeft class="h-4 w-4" />
</button>
