
export type TaskName = string;
export type TaskDescription = string;
export type TaskId = string;

export type RepeatType = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export type RepeatConfig = {
	type: RepeatType;
	interval?: number; // repeat every N days/weeks/months
	endDate?: string; // when to stop repeating
};

export type TimerState = {
	isRunning: boolean;
	startTime?: number; // timestamp
	elapsed?: number; // milliseconds
	targetDuration?: number; // target duration in minutes
};

export type TimeLog = {
	id: string;
	taskId: string;
	taskName: string;
	startTime: number;
	endTime: number;
	duration: number; // milliseconds
	date: string;
};

export type Task = {
	id?: TaskId;
	name: TaskName;
	date: Date | string;
	description?: TaskDescription;
	duration?: number; // in minutes
	repeat?: RepeatConfig;
	subtasks?: Task[];
	done?: boolean;
	timer?: TimerState;
	parentId?: TaskId; // reference to parent task if this is a subtask
	timeLogs?: TimeLog[]; // history of timer sessions
}