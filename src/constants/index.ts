import { PERIOD_MODE } from '@/types';

export const EXPENSE = 'expense';
export const INCOME = 'income';
export const DAY = 'day';
export const MONTH = 'month';
export const YEAR = 'year';
export const ACTIVITY = 'activity';
export const BUDGET = 'budget';
export const ANALYTICS = 'budget/analytics';
export const COLORS = [
	'#2dd4bf', // teal
	'#a78bfa', // violet
	'#fb923c', // orange
	'#60a5fa', // blue
	'#f472b6', // pink
	'#34d399', // emerald
	'#facc15', // yellow
	'#38bdf8', // sky
	'#c084fc', // purple
	'#f87171', // red
	'#4ade80', // green
	'#e879f9', // fuchsia
	'#22d3ee', // cyan
	'#fdba74', // peach
	'#818cf8', // indigo
] as const;

export const MEMBERS_AVATAR_COLORS = [
	{ bg: '#2dd4bf26', fg: '#5eead4' }, // teal (как бренд)
	{ bg: '#818cf826', fg: '#a5b4fc' }, // soft indigo
	{ bg: '#c084fc26', fg: '#d8b4fe' }, // muted violet
	{ bg: '#f472b626', fg: '#f9a8d4' }, // soft pink
	{ bg: '#fb718526', fg: '#fda4af' }, // muted rose
	{ bg: '#fb923c26', fg: '#fdba74' }, // soft orange
	{ bg: '#fbbf2426', fg: '#fcd34d' }, // soft amber
	{ bg: '#34d39926', fg: '#6ee7b7' }, // mint
	{ bg: '#38bdf826', fg: '#7dd3fc' }, // sky
	{ bg: '#94a3b826', fg: '#cbd5e1' }, // slate
] as const;

export const CURRENCIES = [
	{ code: 'BYN', symbol: 'Br', label: 'Бел. рубль' },
	{ code: 'RUB', symbol: '₽', label: 'Рос. рубль' },
	{ code: 'USD', symbol: '$', label: 'Доллар США' },
	{ code: 'EUR', symbol: '€', label: 'Евро' },
] as const;

export type CURRENCY_CODE = (typeof CURRENCIES)[number]['code'];
export const DEFAULT_CURRENCY: CURRENCY_CODE = 'BYN';

export const DEFAULT_PERIOD_MODE: PERIOD_MODE = MONTH;

export const PERIODS = [
	{ code: DAY, label: 'День', description: 'Ежедневные подробности' },
	{ code: MONTH, label: 'Месяц', description: 'Сбалансированный обзор' },
	{ code: YEAR, label: 'Год', description: 'Долгосрочная перспектива' },
] as const;

export const DEFAULT_CATEGORIES = [
	{ name: 'Продукты', icon: 'Groceries', type: EXPENSE },
	{ name: 'Транспорт', icon: 'CarFront', type: EXPENSE },
	{ name: 'Дом', icon: 'Home', type: EXPENSE },
	{ name: 'Кафе', icon: 'Coffee', type: EXPENSE },
	{ name: 'Зарплата', icon: 'Banknote', type: INCOME },
] as const;
