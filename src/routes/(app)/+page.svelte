<script>
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import TasksOverview from '$lib/components/tasks-overview.svelte';
	import StatsDashboard from '$lib/components/stats-dashboard.svelte';
	import * as Tasks from '$lib/components/tasks';
	import * as Calendar from '$lib/components/calendar';
	import { capitalize, relativeDate } from '$lib/utils';

	const context = getTasksContext();
</script>

<div class="mx-auto flex h-full w-full max-w-6xl overflow-hidden p-2 sm:p-4">
	<Tasks.Root class="flex h-full w-full flex-col gap-4 overflow-hidden">
		<nav
			class="flex w-full flex-col flex-nowrap gap-4 py-2 lg:grid lg:grid-cols-[1fr_3fr] lg:gap-4"
		>
			<div class="flex items-center justify-between lg:justify-start">
				<a href="/" class="text-3xl leading-2 font-bold sm:text-4xl">MYRA</a>
				<div class="flex gap-4 lg:hidden">
					<a href="/stats" class="text-sm text-primary hover:underline">Stats</a>
					<a href="/logs" class="text-sm text-primary hover:underline">Logs</a>
				</div>
			</div>

			<div class="flex flex-1 flex-nowrap items-center justify-end gap-4">
				<a href="/stats" class="hidden text-sm text-primary hover:underline lg:inline-block">
					Stats
				</a>
				<a href="/logs" class="hidden text-sm text-primary hover:underline lg:inline-block">
					Logs
				</a>
				<Tasks.Search class="w-full sm:w-80" />
				<Tasks.Filter range={true} />
				<Tasks.New />
			</div>
		</nav>

		<div class="flex flex-col gap-4 overflow-hidden lg:grid lg:grid-cols-[1fr_2fr] lg:gap-8">
			<aside class="hidden flex-col gap-4 overflow-y-auto sm:gap-8 lg:flex">
				<div>
					<TasksOverview />
				</div>

				<div>
					<StatsDashboard />
				</div>

				<div>
					<Calendar.Root class="hidden flex-col gap-4 lg:flex">
						<div class="flex items-center justify-between gap-x-2">
							<Calendar.Header class="px-2 text-sm font-semibold" />

							<section class="flex gap-4">
								<Calendar.PrevButton />
								<Calendar.NextButton />
							</section>
						</div>

						<Calendar.Grid minified={true} />
					</Calendar.Root>
				</div>
			</aside>
			<main class="flex flex-col gap-4 overflow-hidden">
				<div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
					<h1 class="text-xl font-bold sm:text-2xl">
						<time datetime={context._selectedDate}>
							{capitalize(relativeDate(context._selectedDate))}
						</time>
					</h1>

					<Tasks.StatusFilter />
				</div>

				<Tasks.List class="overflow-y-auto" />
			</main>
		</div>
	</Tasks.Root>
</div>
