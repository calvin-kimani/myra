<script lang="ts">
	import { cn } from '$lib/utils';
	import Overlay from '$lib/components/ui/overlay.svelte';
	import NewTaskForm from '$lib/forms/new-task-form.svelte';

	interface Props {
		class?: string;
	}

	let { class: className }: Props = $props();

	let isOpen = $state(false);

	function handleOpen() {
		isOpen = true;
	}

	function handleClose() {
		isOpen = false;
	}
</script>

<button
	onclick={handleOpen}
	class={cn(
		'rounded bg-primary p-2 px-4 font-bold text-primary-foreground transition-colors hover:bg-primary/90',
		className
	)}
>
	+
</button>

<Overlay bind:open={isOpen} onClose={handleClose}>
	<div class="mx-auto mt-20 max-w-md border bg-card p-4 shadow-lg">
		<h2 class="mb-4! text-xl font-bold">New Task</h2>
		<NewTaskForm onSubmit={() => handleClose()} />
	</div>
</Overlay>
