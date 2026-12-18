import { TRANSACTION_FROM_DB, TRANSACTION_TYPE } from '@/types';

export const mapTransactions = (transactions: TRANSACTION_FROM_DB[]): TRANSACTION_TYPE[] => {
	return (transactions ?? []).map((row) => ({
		id: row.id,
		userId: row.user_id,
		amount: row.amount,
		type: row.type,
		note: row.note,
		created_at: row.created_at,
		categories: (Array.isArray(row.categories) ? row.categories[0] : row.categories) ?? null,
		categoryId: row.category_id,
	}));
};
