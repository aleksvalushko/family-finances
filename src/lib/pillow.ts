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
