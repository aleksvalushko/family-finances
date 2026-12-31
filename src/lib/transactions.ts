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

export function mergeTransactions(
	server: TRANSACTION_TYPE[],
	optimistic: TRANSACTION_TYPE[],
	deletedIds: string[] = []
): TRANSACTION_TYPE[] {
	const deleted = new Set(deletedIds);
	const visibleServer = server.filter((row) => !deleted.has(row.id));
	const visibleOptimistic = optimistic.filter((row) => !deleted.has(row.id));
	const serverIds = new Set(visibleServer.map((row) => row.id));
	const onlyOptimistic = visibleOptimistic.filter((row) => !serverIds.has(row.id));
	const fromServer = visibleServer.map(
		(row) => visibleOptimistic.find((item) => item.id === row.id) ?? row
	);

	return [...onlyOptimistic, ...fromServer].sort(
		(a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
	);
}

export function isSameTransactionRow(server: TRANSACTION_TYPE, opt: TRANSACTION_TYPE): boolean {
	return (
		Number(server.amount) === Number(opt.amount) &&
		server.type === opt.type &&
		(server.categoryId ?? null) === (opt.categoryId ?? null) &&
		(server.note ?? null) === (opt.note ?? null) &&
		new Date(server.created_at).getTime() === new Date(opt.created_at).getTime()
	);
}
