import { browser } from '$app/environment';
import { LocalStorage } from '$lib/utils';
import { nanoid } from 'nanoid';
import { getContext, setContext } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';

import type { Task, TaskId } from '$lib/types';

const TASKS_CONTEXT = Symbol('tasks-context');

export class TasksContext {

    _allTasks = new SvelteMap<TaskId, Task>();
    _filteredTasks = new SvelteMap<string, Task[]>();

    _selectedDate = $state("");
    _startDate = $state("");
    _endDate = $state("");
    _useRange = $state(false);

    _tasksForSelectedDate = $derived.by(() => {
        if (this._useRange && this._startDate && this._endDate) {
            return this.getTasksByDateRange(this._startDate, this._endDate);
        }
        return this.getTasksByDate(this._selectedDate);
    })
    _localStorage = $state<LocalStorage>();

    constructor(date?: string) {
        this._init(date);
    }

    _init(date?: string) {
        if (!browser) {
            console.error("THIS CONTEXT CAN ONLY BE SET IN THE BROWSER");
            return;
        }

        if (date) this._selectedDate = date;

        this._localStorage = new LocalStorage();

        let tasks: any = this._localStorage.read("tasks");

        if (!tasks || tasks.length === 0) {
            tasks = [];

            this._localStorage.write('tasks', tasks);
        }

        this._setAllTasks(tasks)
    }

    _setAllTasks(tasks: Task[]) {
        for (let index = 0; index < tasks.length; index++) {
            let id = tasks[index].id ?? this._generateTaskId();

            this._allTasks.set(id, tasks[index]);
        }

        // Filter tasks after loading them
        this._filter();
    }

    _generateTaskId() {
        return nanoid();
    }

    _filter() {
        // Clear existing filtered tasks
        this._filteredTasks.clear();

        for (let task of this._allTasks.values()) {
            // Extract date portion (YYYY-MM-DD) from ISO string
            const dateKey = typeof task.date === 'string'
                ? task.date.split('T')[0]
                : task.date.toISOString().split('T')[0];

            if (!this._filteredTasks.has(dateKey)) {
                this._filteredTasks.set(dateKey, []);
            }

            this._filteredTasks.get(dateKey)!.push(task);
        }
    }

    addTask(task: Task) {
        let id = this._generateTaskId();
        task.id = id;

        // Convert Date to ISO string if it's a Date object
        if (task.date instanceof Date) {
            task.date = task.date.toISOString();
        }

        // If this is a subtask, add it to the parent
        if (task.parentId) {
            const parentTask = this._allTasks.get(task.parentId);
            if (parentTask) {
                const subtasks = parentTask.subtasks || [];
                subtasks.push(task);
                this.updateTask(task.parentId, { subtasks });
                return;
            }
        }

        // Add to in-memory map
        this._allTasks.set(id, task);

        // Convert map to array and save to localStorage
        const tasksArray = Array.from(this._allTasks.values());
        this._localStorage?.write("tasks", tasksArray);

        this._filter();
    }

    getTask(id: TaskId) {
        return this._localStorage?.read(id);
    }

    updateTask(id: TaskId, updates: Partial<Task>) {
        const task = this._allTasks.get(id);
        if (!task) return;

        const updatedTask = { ...task, ...updates };
        this._allTasks.set(id, updatedTask);

        // Save to localStorage
        const tasksArray = Array.from(this._allTasks.values());
        this._localStorage?.write("tasks", tasksArray);

        // Re-filter to update the filtered tasks
        this._filter();
    }

    deleteTask(id: TaskId) {
        this._allTasks.delete(id);

        // Save to localStorage
        const tasksArray = Array.from(this._allTasks.values());
        this._localStorage?.write("tasks", tasksArray);

        // Re-filter to update the filtered tasks
        this._filter();
    }

    getTasksByDate(date: string) {
        return this._filteredTasks.get(date);
    }

    getTasksByDateRange(startDate: string, endDate: string): Task[] {
        const tasks: Task[] = [];
        const start = new Date(startDate);
        const end = new Date(endDate);

        for (const [dateKey, dateTasks] of this._filteredTasks.entries()) {
            const taskDate = new Date(dateKey);
            if (taskDate >= start && taskDate <= end) {
                tasks.push(...dateTasks);
            }
        }

        return tasks;
    }

    // Check if any timer is running in task or its subtasks
    isTimerRunningInTask(task: Task): boolean {
        if (task.timer?.isRunning) return true;

        if (task.subtasks) {
            for (const subtask of task.subtasks) {
                if (this.isTimerRunningInTask(subtask)) return true;
            }
        }

        return false;
    }

    // Find and stop any running timer in task tree
    stopAllTimersInTask(task: Task): void {
        if (task.timer?.isRunning) {
            this.updateTask(task.id!, {
                timer: {
                    ...task.timer,
                    isRunning: false
                }
            });
        }

        if (task.subtasks) {
            for (const subtask of task.subtasks) {
                this.stopAllTimersInTask(subtask);
            }
        }
    }
}

export function setTasksContext(date?: string) {
    return setContext(TASKS_CONTEXT, new TasksContext(date));
}

export function getTasksContext() {
    return getContext<ReturnType<typeof setTasksContext>>(TASKS_CONTEXT);
}