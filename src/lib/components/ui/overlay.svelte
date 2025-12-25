<script lang="ts">
	import { cn } from '$lib/utils';
	import { onMount, type Snippet } from 'svelte';

	interface Props {
		class?: string;
		children?: Snippet;
		open?: boolean;
		onClose?: () => void;
	}

	let { class: className, children, open = $bindable(false), onClose }: Props = $props();
	let isOpen = $state(open);

	// Sync isOpen with open prop
	$effect(() => {
		isOpen = open;
	});

	// Handle backdrop click
	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) {
			handleClose();
		}
	}

	// Handle backdrop keyboard activation (Enter or Space)
	function handleBackdropKeydown(e: KeyboardEvent) {
		// Only handle if the backdrop itself is the target (not child elements like inputs)
		if (e.target !== e.currentTarget) return;

		if (e.key === 'Enter' || e.key === ' ') {
			// Ensure keyboard activation only when focused on the backdrop
			// and not when modifier keys are present
			if (!(e.metaKey || e.ctrlKey || e.altKey || e.shiftKey)) {
				e.preventDefault();
				handleClose();
			}
		}
	}

	// Handle escape key
	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Escape') {
			handleClose();
		}
	}

	function handleClose() {
		isOpen = false;
		onClose?.();
	}

	// Add/remove event listener for escape key
	onMount(() => {
		if (isOpen) {
			document.addEventListener('keydown', handleKeydown);
			// Prevent body scroll
			document.body.style.overflow = 'hidden';
		}

		return () => {
			document.removeEventListener('keydown', handleKeydown);
			document.body.style.overflow = '';
		};
	});
</script>

{#if isOpen}
	<div
		class={cn(
			'fixed inset-0 z-100!',
			'bg-background/50 backdrop-blur-lg',
			'animate-in fade-in-0 duration-200',
			className
		)}
		tabindex="-1"
		onclick={handleBackdropClick}
		onkeydown={handleBackdropKeydown}
		role="dialog"
		aria-modal="true"
	>
		{@render children?.()}
	</div>
{/if}
