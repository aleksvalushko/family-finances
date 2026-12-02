export type TRANSACTION_OPTION_TYPE = 'expense' | 'income';

export type CATEGORY_TYPE = {
	id: string;
	name: string;
	icon: string;
};

export type TRANSACTION_TYPE = {
	id: string;
	amount: number;
	type: TRANSACTION_OPTION_TYPE;
	note: string | null;
	created_at: string;
	categories: { icon: string; name: string } | null;
	categoryId: string | null;
};

export type TRANSACTION_FROM_DB = Omit<TRANSACTION_TYPE, 'categoryId' | 'categories'> & {
	category_id: string | null;
	categories: { icon: string; name: string }[] | null;
};

export type GROUPED_TRANSACTION_ITEM = {
	key: string;
	title: string;
	total: number;
	items: TRANSACTION_TYPE[];
};

export type GROUPED_TRANSACTIONS = GROUPED_TRANSACTION_ITEM[];
