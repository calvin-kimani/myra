import { clsx, type ClassValue } from 'clsx';

export * from './fetch';
export * from './calendar';
export * from './local-storage';

export function cn(...classes: ClassValue[]) {
	return clsx(classes);
}

export function capitalize(str: string): string {
	if (!str) return str;
	return str.charAt(0).toUpperCase() + str.slice(1);
}

export function relativeDate(dateString: string): string {
	if (!dateString) return '';

	const targetDate = new Date(dateString);
	const today = new Date();

	// Reset time to midnight for accurate day comparison
	targetDate.setHours(0, 0, 0, 0);
	today.setHours(0, 0, 0, 0);

	const diffTime = targetDate.getTime() - today.getTime();
	const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

	// Handle special cases
	if (diffDays === 0) return 'today';
	if (diffDays === 1) return 'tomorrow';
	if (diffDays === -1) return 'yesterday';

	// Calculate months and remaining days
	const absDays = Math.abs(diffDays);
	const months = Math.floor(absDays / 30);
	const remainingDays = absDays % 30;

	let result = '';

	if (months > 0) {
		result += `${months} month${months > 1 ? 's' : ''}`;
		if (remainingDays > 0) {
			result += ` ${remainingDays} day${remainingDays > 1 ? 's' : ''}`;
		}
	} else {
		result = `${absDays} day${absDays > 1 ? 's' : ''}`;
	}

	// Add "ago" or "from now"
	if (diffDays < 0) {
		result += ' ago';
	} else {
		result += ' from now';
	}

	return result;
}
