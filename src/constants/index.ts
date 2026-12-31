import { PERIOD_MODE } from '@/types';

export const EXPENSE = 'expense';
export const INCOME = 'income';
export const DAY = 'day';
export const MONTH = 'month';
export const YEAR = 'year';
export const ACTIVITY = 'activity';
export const BUDGET = 'budget';
export const ANALYTICS = 'budget/analytics';
export const CSV = 'csv';
export const PDF = 'pdf';
export const ALL = 'all';
export const ME = 'me';
export const DEPOSIT = 'deposit';
export const WITHDRAW = 'withdraw';
export const COLORS = [
	'#dc2e7f',
	'#22c55e',
	'#3b82f6',
	'#e49102',
	'#8922f3',
	'#06a38f',
	'#ef4444',
	'#84cc16',
	'#0ea5e9',
	'#f97316',
	'#d946ef',
	'#eab308',
	'#6366f1',
	'#04b67d',
	'#ea54a4',
	'#06b6d4',
	'#fb7185',
	'#8b5cf6',
	'#508804',
	'#f38cbe',
	'#2563eb',
	'#facc15',
	'#bb0dd8',
	'#76ccc0',
] as const;

export const MEMBERS_AVATAR_COLORS = [
	{ bg: '#2dd4bf26', fg: '#5eead4' },
	{ bg: '#818cf826', fg: '#a5b4fc' },
	{ bg: '#c084fc26', fg: '#d8b4fe' },
	{ bg: '#f472b626', fg: '#f9a8d4' },
	{ bg: '#fb718526', fg: '#fda4af' },
	{ bg: '#fb923c26', fg: '#fdba74' },
	{ bg: '#fbbf2426', fg: '#fcd34d' },
	{ bg: '#34d39926', fg: '#6ee7b7' },
	{ bg: '#38bdf826', fg: '#7dd3fc' },
	{ bg: '#94a3b826', fg: '#cbd5e1' },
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
	{ name: 'Дом', icon: 'Home', type: EXPENSE },
	{ name: 'Кафе', icon: 'Coffee', type: EXPENSE },
	{ name: 'Зарплата', icon: 'CircleDollarSign', type: INCOME },
] as const;

export const NOTE_SUGGESTIONS_LIMIT = 5;
export const NOTE_HISTORY_LIMIT = 200;

export const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'back'] as const;
