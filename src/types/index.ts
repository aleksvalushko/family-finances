import {
	ACTIVITY,
	ALL,
	ANALYTICS,
	BUDGET,
	CSV,
	CURRENCY_CODE,
	DAY,
	DEPOSIT,
	EXPENSE,
	INCOME,
	ME,
	MONTH,
	PDF,
	WITHDRAW,
	YEAR,
} from '@/constants';

export type TRANSACTION_OPTION_TYPE = typeof EXPENSE | typeof INCOME;
export type PERIOD_TAB = typeof ACTIVITY | typeof BUDGET | typeof ANALYTICS;
export type LIMIT_TONE = 'danger' | 'warn' | 'ok';
export type CURRENCY = CURRENCY_CODE;
export type PERIOD_MODE = typeof DAY | typeof MONTH | typeof YEAR;
export type EXPORT_FORMAT = typeof CSV | typeof PDF;
export type WHOSE_TRANSACTIONS = typeof ALL | typeof ME;

export type PROFILE_TYPE = {
	id: string;
	familyId: string;
	displayName: string;
	email: string;
	currency?: CURRENCY;
	defaultPeriod?: PERIOD_MODE;
	familyName?: string;
};

export type FAMILY_MEMBER_TYPE = {
	id: string;
	displayName: string;
	isMe: boolean;
	color: { bg: string; fg: string };
};

export type CATEGORY_TYPE = {
	id: string;
	name: string;
	icon: string;
	type: TRANSACTION_OPTION_TYPE;
};

export type TRANSACTION_DRAFT = {
	id: string;
	userId: string;
	amount: number;
	type: TRANSACTION_OPTION_TYPE;
	note: string | null;
	categoryId: string | null;
	createdAt: Date;
};

export type TRANSACTION_TYPE = {
	id: string;
	userId: string;
	amount: number;
	type: TRANSACTION_OPTION_TYPE;
	note: string | null;
	created_at: string;
	categories: { icon: string; name: string } | null;
	categoryId: string | null;
};

export type TRANSACTION_FROM_DB = Omit<TRANSACTION_TYPE, 'categoryId' | 'categories' | 'userId'> & {
	category_id: string | null;
	user_id: string;
	categories: { icon: string; name: string }[] | null;
};

export type GROUPED_TRANSACTION_ITEM = {
	key: string;
	title: string;
	total: number;
	items: TRANSACTION_TYPE[];
};

export type GROUPED_TRANSACTIONS = GROUPED_TRANSACTION_ITEM[];

export type MONTH_TRANSACTION_TYPE = {
	id: string;
	userId: string;
	amount: number;
	type: TRANSACTION_OPTION_TYPE;
	createdAt: string;
};

export type BUDGET_LIMIT_TYPE = {
	id: string;
	categoryId: string;
	month: string;
	amount: number;
	spent?: number;
	categories: { name: string; icon: string } | null;
};

export type BUDGET_LIMIT_DRAFT = {
	categoryId: string;
	amount: number;
	limitId?: string;
};

export type BREAKDOWN_ENTRY = {
	note: string | null;
	amount: number;
};

export type BREAKDOWN_ITEM = {
	id: string;
	name: string;
	value: number;
	percent: number;
	fill: string;
	color: string;
	entries: BREAKDOWN_ENTRY[];
};

export type PREFERENCES = {
	currency: CURRENCY_CODE;
	defaultPeriod: PERIOD_MODE;
};

export type PILLOW_KIND = typeof DEPOSIT | typeof WITHDRAW;

export type PILLOW = {
	id: string;
	userId: string;
	amount: number;
	kind: PILLOW_KIND;
	note: string | null;
	createdAt: string;
};

export type PILLOW_DRAFT = {
	id: string;
	userId: string;
	amount: number;
	kind: PILLOW_KIND;
	note: string | null;
	createdAt: Date;
};

export type PILLOW_FROM_DB = {
	id: string;
	user_id: string;
	amount: number;
	kind: PILLOW_KIND;
	note: string | null;
	created_at: string;
};

export type GROUPED_PILLOW_ITEM = {
	key: string;
	title: string;
	total: number;
	items: PILLOW[];
};
