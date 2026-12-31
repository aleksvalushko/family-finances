import { GROUPED_PILLOW_ITEM, PILLOW, PILLOW_FROM_DB } from '@/types';
import { DEPOSIT, WITHDRAW } from '@/constants';
import { format } from 'date-fns';
import { formatDateTitle } from '@/lib/utils';

export function getPillowTotalAmount(rows: PILLOW[]): number {
	let total = 0;

	for (const row of rows) {
		const amount = Number(row.amount);
		total += row.kind === DEPOSIT ? amount : -amount;
	}

	return total;
}

export const mapPillow = (pillow: PILLOW_FROM_DB[]): PILLOW[] => {
	return (pillow ?? []).map((row) => ({
		id: row.id,
		userId: row.user_id,
		amount: row.amount,
		kind: row.kind,
		note: row.note,
		createdAt: row.created_at,
	}));
};

export function groupPillow(rows: PILLOW[]): GROUPED_PILLOW_ITEM[] {
	const grouped = new Map<string, GROUPED_PILLOW_ITEM>();

	for (const row of rows) {
		const key = format(row.createdAt, 'dd-MM-yyyy');
		let existingGroup = grouped.get(key);

		if (!existingGroup) {
			existingGroup = {
				key,
				title: formatDateTitle(new Date(row.createdAt)),
				total: 0,
				items: [],
			};
			grouped.set(key, existingGroup);
		}

		existingGroup.items.push(row);

		existingGroup.total =
			row.kind === WITHDRAW ? existingGroup.total - row.amount : existingGroup.total + row.amount;
	}

	return Array.from(grouped.values());
}

export function mergePillowRows(
	server: PILLOW[],
	optimistic: PILLOW[],
	deletedIds: string[] = []
): PILLOW[] {
	const deleted = new Set(deletedIds);
	const visibleServer = server.filter((row) => !deleted.has(row.id));
	const visibleOptimistic = optimistic.filter((row) => !deleted.has(row.id));
	const serverIds = new Set(visibleServer.map((row) => row.id));
	const onlyOptimistic = visibleOptimistic.filter((row) => !serverIds.has(row.id));
	const fromServer = visibleServer.map(
		(row) => visibleOptimistic.find((item) => item.id === row.id) ?? row
	);

	return [...onlyOptimistic, ...fromServer].sort(
		(a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
	);
}

export function isSamePillowRow(server: PILLOW, opt: PILLOW): boolean {
	return (
		Number(server.amount) === Number(opt.amount) &&
		server.kind === opt.kind &&
		(server.note ?? null) === (opt.note ?? null) &&
		new Date(server.createdAt).getTime() === new Date(opt.createdAt).getTime()
	);
}
