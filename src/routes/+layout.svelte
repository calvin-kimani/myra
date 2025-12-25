<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import { setTasksContext } from '$lib/contexts/tasks-context.svelte';

	let { children } = $props();

	const today = new Date();
	const todayString = today.toISOString().split('T')[0];

	setTasksContext(todayString);
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="h-screen w-screen overflow-hidden">
	{@render children()}
</div>
