<script lang="ts">
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import StatsDashboard from '$lib/components/stats-dashboard.svelte';

	const tasksContext = getTasksContext();
</script>

<div class="mx-auto flex h-full w-full max-w-6xl flex-col gap-6 overflow-hidden p-2 sm:p-4">
	<nav class="flex flex-col items-start gap-2 py-2 sm:flex-row sm:items-center sm:justify-between sm:py-4">
		<div class="flex items-center gap-2 sm:gap-4">
			<a href="/" class="text-3xl font-bold leading-2 sm:text-4xl">MYRA</a>
			<span class="text-muted-foreground">/</span>
			<h1 class="text-xl font-bold sm:text-2xl">Statistics</h1>
		</div>
		<div class="flex gap-4">
			<a href="/logs" class="text-sm text-primary hover:underline">Time Logs</a>
		</div>
	</nav>

	<div class="flex flex-col gap-6 overflow-y-auto">
		<StatsDashboard />
	</div>
</div>
