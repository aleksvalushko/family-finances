import { format } from 'date-fns';
import { DAY, MONTH, YEAR } from '@/constants';
import { isToday } from 'date-fns/isToday';
import { isYesterday } from 'date-fns/isYesterday';
import { PERIOD_MODE, PERIOD_TAB } from '@/types';

export type PERIOD = {
	mode: PERIOD_MODE;
	date: string;
};

function first(value: string | string[] | undefined) {
	return Array.isArray(value) ? value[0] : value;
}

function parseParts(date: string) {
	const [day, month, year] = date.split('-').map(Number);
	return { day, month, year };
}

function formatDate(day: number, month: number, year: number) {
	return format(new Date(year, month - 1, day), 'dd-MM-yyyy');
}

function isRealDate(value: string | undefined): value is string {
	if (!value || !/^\d{2}-\d{2}-\d{4}$/.test(value)) return false;
	const { day, month, year } = parseParts(value);
	const date = new Date(year, month - 1, day);
	return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

export function snap(period: PERIOD): PERIOD {
	const { month, year } = parseParts(period.date);
	if (period.mode === YEAR) return { mode: YEAR, date: formatDate(1, 1, year) };
	if (period.mode === MONTH) return { mode: MONTH, date: formatDate(1, month, year) };
	return period;
}

export function capitalize(value: string) {
	return value.charAt(0).toUpperCase() + value.slice(1);
}

export function parsePeriod(
	raw: { period?: string | string[]; date?: string | string[] },
	fallbackMode: PERIOD_MODE = MONTH
): PERIOD {
	const modeRaw = first(raw.period);
	const mode: PERIOD_MODE =
		modeRaw === DAY || modeRaw === MONTH || modeRaw === YEAR ? modeRaw : fallbackMode;
	const dateRaw = first(raw.date);
	const date = isRealDate(dateRaw) ? dateRaw : format(new Date(), 'dd-MM-yyyy');
	return snap({ mode, date });
}

export function getRange(period: PERIOD) {
	const { day, month, year } = parseParts(period.date);
	if (period.mode === DAY) {
		return {
			start: new Date(year, month - 1, day),
			end: new Date(year, month - 1, day + 1),
		};
	}
	if (period.mode === MONTH) {
		return {
			start: new Date(year, month - 1, 1),
			end: new Date(year, month, 1),
		};
	}
	return {
		start: new Date(year, 0, 1),
		end: new Date(year + 1, 0, 1),
	};
}

export function shift(period: PERIOD, delta: -1 | 1): PERIOD {
	const { day, month, year } = parseParts(period.date);
	if (period.mode === DAY) {
		return { mode: DAY, date: format(new Date(year, month - 1, day + delta), 'dd-MM-yyyy') };
	}
	if (period.mode === MONTH) {
		return { mode: MONTH, date: format(new Date(year, month - 1 + delta, 1), 'dd-MM-yyyy') };
	}
	return { mode: YEAR, date: formatDate(1, 1, year + delta) };
}

export function periodLabel(period: PERIOD) {
	const { day, month, year } = parseParts(period.date);
	const date = new Date(year, month - 1, day);

	if (period.mode === DAY) {
		if (isToday(date)) return { title: 'Сегодня', modeLabel: 'ДЕНЬ' };
		if (isYesterday(date)) return { title: 'Вчера', modeLabel: 'ДЕНЬ' };

		const title = new Intl.DateTimeFormat('ru-RU', {
			day: 'numeric',
			month: 'long',
			year: 'numeric',
		})
			.format(date)
			.split(' ')
			.slice(0, 3)
			.join(' ');
		return { title, modeLabel: 'ДЕНЬ' };
	}

	if (period.mode === MONTH) {
		const raw = new Intl.DateTimeFormat('ru-RU', {
			month: 'long',
			year: 'numeric',
		})
			.format(date)
			.split(' ')
			.slice(0, 2)
			.join(' ');
		return { title: capitalize(raw), modeLabel: 'МЕСЯЦ' };
	}

	return { title: String(year), modeLabel: 'ГОД' };
}

export function periodHref(period: PERIOD, tab: PERIOD_TAB) {
	const snapped = snap(period);
	return `/${tab}?period=${snapped.mode}&date=${snapped.date}`;
}

export function currentMonth(): { start: Date; end: Date } {
	const now = new Date();
	const start = new Date(now.getFullYear(), now.getMonth(), 1);
	const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
	return { start, end };
}

export function isFuturePeriod(period: PERIOD, start: Date, now = new Date()): boolean {
	if (period.mode === DAY) {
		const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
		return start.getTime() > today.getTime();
	}
	if (period.mode === MONTH) {
		const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
		return start.getTime() > thisMonth.getTime();
	}
	return start.getFullYear() > now.getFullYear();
}

export function periodComparisonCopy(mode: PERIOD['mode']) {
	if (mode === DAY) {
		return {
			future: 'Этот день ещё не наступил',
			noPrevious: 'Нет расходов в предыдущий день для сравнения',
			less: 'меньше чем в предыдущий день',
			more: 'больше чем в предыдущий день',
			expensesHint: 'в этот день',
		};
	}
	if (mode === YEAR) {
		return {
			future: 'Этот год ещё не начался',
			noPrevious: 'Нет расходов в предыдущем году для сравнения',
			less: 'меньше чем в предыдущем году',
			more: 'больше чем в предыдущем году',
			expensesHint: 'в этом году',
		};
	}
	return {
		future: 'Этот месяц ещё не начался',
		noPrevious: 'Нет расходов в предыдущем месяце для сравнения',
		less: 'меньше чем в предыдущем месяце',
		more: 'больше чем в предыдущем месяце',
		expensesHint: 'в этом месяце',
	};
}
