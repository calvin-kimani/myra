<script lang="ts">
	import { cn } from '$lib/utils';
	import { onMount } from 'svelte';

	interface Props {
		value: number;
		min?: number;
		max?: number;
		size?: number;
		class?: string;
		unit?: string;
		showValue?: boolean;
		color?: string;
	}

	let {
		value = $bindable(),
		min = 0,
		max = 100,
		size = 100,
		class: className,
		unit = '',
		showValue = true,
		color = 'var(--color-primary)'
	}: Props = $props();

	let displayValue = $state(0);
	let isAnimating = $state(false);

	async function startupAnimation() {
		isAnimating = true;

		// Sweep to max
		const sweepDuration = 500;
		const sweepSteps = 30;

		for (let i = 0; i <= sweepSteps; i++) {
			displayValue = (i / sweepSteps) * max;
			await new Promise((resolve) => setTimeout(resolve, sweepDuration / sweepSteps));
		}

		// Small pause at max
		await new Promise((resolve) => setTimeout(resolve, 200));

		// Settle to actual value
		const settleDuration = 600;
		const settleSteps = 30;

		for (let i = 0; i <= settleSteps; i++) {
			const progress = i / settleSteps;
			displayValue = max - (max - value) * progress;
			await new Promise((resolve) => setTimeout(resolve, settleDuration / settleSteps));
		}

		displayValue = value;
		isAnimating = false;
	}

	let percentage = $derived((displayValue / max) * 100);

	onMount(() => {
		startupAnimation();
	});

	// Smoothly update display value when value changes (after initial animation)
	let previousValue = $state(value);
	$effect(() => {
		const currentValue = value; // Capture current value
		if (!isAnimating && currentValue !== previousValue) {
			// Animate to new value smoothly
			const start = displayValue;
			const end = currentValue;
			const duration = 100;
			const steps = 5;

			(async () => {
				for (let i = 0; i <= steps; i++) {
					const progress = i / steps;
					displayValue = start + (end - start) * progress;
					await new Promise((resolve) => setTimeout(resolve, duration / steps));
				}
				displayValue = end;
				previousValue = end;
			})();
		}
	});
</script>

<div
	class={cn('gauge flex items-center justify-center text-4xl font-bold', className)}
	style="--percentage: {percentage}; --gauge-color: {color}; width: {size}px; height: {size}px;"
>
	<div class="z-10 flex h-fit w-fit items-center justify-center gap-0 font-minecrafter">
		<span class="relative">
			{Math.round(displayValue)}
		</span>

		{#if unit}
			<span class="text-2xl">{unit}</span>
		{/if}
	</div>
</div>

<style>
	.gauge {
		position: relative;
		border-radius: 100%;
		background: conic-gradient(
			from 180deg,
			var(--gauge-color) 0% calc(var(--percentage) * 1%),
			var(--color-muted) calc(var(--percentage) * 1%) 100%
		);
	}

	.gauge::after {
		content: '';
		position: absolute;
		top: 10px;
		left: 10px;
		height: calc(100% - 20px);
		width: calc(100% - 20px);
		border-radius: 100%;
		background: var(--color-background);
	}
</style>
