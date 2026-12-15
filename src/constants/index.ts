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
	'#f43f5e', // розовый
	'#22c55e', // зелёный
	'#3b82f6', // синий
	'#f59e0b', // янтарный
	'#a855f7', // фиолетовый
	'#14b8a6', // бирюзовый
	'#ef4444', // красный
	'#84cc16', // лайм
	'#0ea5e9', // голубой
	'#f97316', // оранжевый
	'#d946ef', // фуксия
	'#eab308', // жёлтый
	'#6366f1', // индиго
	'#10b981', // изумрудный
	'#ec4899', // маджента
	'#06b6d4', // циан
	'#fb7185', // коралловый
	'#8b5cf6', // сиреневый
	'#65a30d', // оливковый
	'#f472b6', // ярко-розовый
	'#2563eb', // насыщенный синий
	'#facc15', // золотой
	'#c026d3', // пурпурный
	'#2dd4bf', // аквамарин
] as const;

export const MEMBERS_AVATAR_COLORS = [
	{ bg: '#2dd4bf26', fg: '#5eead4' }, // teal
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
	{ name: 'Дом', icon: 'Home', type: EXPENSE },
	{ name: 'Кафе', icon: 'Coffee', type: EXPENSE },
	{ name: 'Зарплата', icon: 'CircleDollarSign', type: INCOME },
] as const;
