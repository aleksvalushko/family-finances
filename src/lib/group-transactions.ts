import { GROUPED_TRANSACTION_ITEM, GROUPED_TRANSACTIONS, TRANSACTION_TYPE } from '@/types';
import { format } from 'date-fns';
import { EXPENSE } from '@/constants';

const formatDateTitle = (dateStr: Date): string => {
	return new Intl.DateTimeFormat('ru-RU', {
		day: 'numeric',
		month: 'long',
	})
		.formatToParts(dateStr)
		.filter((part) => part.type === 'month' || part.type === 'day')
		.map((part) => part.value)
		.join(' ');
};

export function groupTransaction(transactions: TRANSACTION_TYPE[]): GROUPED_TRANSACTIONS {
	const grouped = new Map<string, GROUPED_TRANSACTION_ITEM>();

	for (const transaction of transactions) {
		const key = format(transaction.created_at, 'dd-MM-yyyy');
		let existingGroup = grouped.get(key);

		if (!existingGroup) {
			existingGroup = {
				key,
				title: formatDateTitle(new Date(transaction.created_at)),
				total: 0,
				items: [],
			};
			grouped.set(key, existingGroup);
		}

		existingGroup.items.push(transaction);

		existingGroup.total =
			transaction.type === EXPENSE
				? existingGroup.total - transaction.amount
				: existingGroup.total + transaction.amount;
	}

	return Array.from(grouped.values());
}
