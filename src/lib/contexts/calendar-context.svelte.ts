import { browser } from '$app/environment';
import { getContext, setContext } from 'svelte';

const CALENDAR_CONTEXT = Symbol('calendar-context');

export class CalendarContext {
	year = $state(0);
	month = $state(0);
	selectedDates = $state<string[]>([]);
	multiSelect = $state(false);

	constructor(year?: number, month?: number) {
		this._init(year, month);
	}

	_init(initialYear?: number, initialMonth?: number) {
		if (!browser) {
			console.error('CALENDAR CONTEXT CAN ONLY BE SET IN THE BROWSER');
			return;
		}

		const now = new Date();
		this.year = initialYear ?? now.getFullYear();
		this.month = initialMonth ?? now.getMonth() + 1;
	}

	nextMonth = () => {
		if (this.month === 12) {
			this.month = 1;
			this.year += 1;
		} else {
			this.month += 1;
		}
	};

	prevMonth = () => {
		if (this.month === 1) {
			this.month = 12;
			this.year -= 1;
		} else {
			this.month -= 1;
		}
	};

	goToDate = (date: Date) => {
		this.year = date.getFullYear();
		this.month = date.getMonth() + 1;
	};

	getDateKey(day: number): string {
		const date = new Date(this.year, this.month - 1, day);
		const year = date.getFullYear();
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const dayStr = String(date.getDate()).padStart(2, '0');
		return `${year}-${month}-${dayStr}`;
	}

	toggleDate(dateKey: string) {
		if (this.multiSelect) {
			const index = this.selectedDates.indexOf(dateKey);
			if (index > -1) {
				this.selectedDates.splice(index, 1);
			} else {
				this.selectedDates.push(dateKey);
			}
		} else {
			this.selectedDates = [dateKey];
		}
	}

	isDateSelected(dateKey: string): boolean {
		return this.selectedDates.includes(dateKey);
	}

	clearSelection() {
		this.selectedDates = [];
	}
}

export function setCalendarContext(year?: number, month?: number) {
	return setContext(CALENDAR_CONTEXT, new CalendarContext(year, month));
}

export function getCalendarContext() {
	return getContext<ReturnType<typeof setCalendarContext>>(CALENDAR_CONTEXT);
}
