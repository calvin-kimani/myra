<script lang="ts">
	import { getTasksContext } from '$lib/contexts/tasks-context.svelte';
	import { cn } from '$lib/utils';
	import { setContext, type Snippet } from 'svelte';

	const tasksContext = getTasksContext();

	let searchTerm = $state('');
	let statusFilter = $state<'all' | 'pending' | 'done'>('all');

	// Provide local context for child components
	setContext('tasks-ui', {
		get searchTerm() {
			return searchTerm;
		},
		set searchTerm(value: string) {
			searchTerm = value;
		},
		get statusFilter() {
			return statusFilter;
		},
		set statusFilter(value: 'all' | 'pending' | 'done') {
			statusFilter = value;
		},
		get selectedDate() {
			return tasksContext._selectedDate;
		},
		set selectedDate(value: string) {
			tasksContext._selectedDate = value;
		},
		get startDate() {
			return tasksContext._startDate;
		},
		set startDate(value: string) {
			tasksContext._startDate = value;
		},
		get endDate() {
			return tasksContext._endDate;
		},
		set endDate(value: string) {
			tasksContext._endDate = value;
		},
		get useRange() {
			return tasksContext._useRange;
		},
		set useRange(value: boolean) {
			tasksContext._useRange = value;
		},
		get tasksForSelectedDate() {
			const tasks = tasksContext._tasksForSelectedDate || [];

			// Apply status filter
			let filteredTasks = tasks;
			if (statusFilter === 'pending') {
				filteredTasks = tasks.filter((task) => !task.done);
			} else if (statusFilter === 'done') {
				filteredTasks = tasks.filter((task) => task.done);
			}

			// Apply search filter
			if (!searchTerm) return filteredTasks;

			return filteredTasks.filter((task) => {
				const searchLower = searchTerm.toLowerCase();
				return (
					task.name.toLowerCase().includes(searchLower) ||
					task.description?.toLowerCase().includes(searchLower)
				);
			});
		}
	});

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { class: className, children }: Props = $props();
</script>

<div class={cn(className)}>
	{@render children()}
</div>
