'use client';

import { TRANSACTION_TYPE } from '@/types';
import { TransactionRow } from '@/components/family/TransactionRow';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { formatMoney } from '@/lib/money';
import { useEffect } from 'react';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';
import { isSameTransactionRow, mergeTransactions } from '@/lib/transactions';

export function HomeTransactionList({
	serverTransactions,
	limit = 5,
}: {
	serverTransactions: TRANSACTION_TYPE[];
	limit: number;
}) {
	const { optimistic, deletedIds, removeOptimistic, unmarkDeleted } = useOptimisticTransactions();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const merged = mergeTransactions(serverTransactions, optimistic, deletedIds);
	const visible = merged.slice(0, limit);

	useEffect(() => {
		for (const opt of optimistic) {
			const server = serverTransactions.find((tx) => tx.id === opt.id);
			if (!server) continue;
			if (isSameTransactionRow(server, opt)) removeOptimistic(opt.id);
		}

		for (const id of deletedIds) {
			const server = serverTransactions.find((tx) => tx.id === id);
			if (!server) unmarkDeleted(id);
		}
	}, [serverTransactions, optimistic, deletedIds, removeOptimistic, unmarkDeleted]);

	if (visible.length === 0) {
		return (
			<div className='create-card flex min-h-[160px] w-full flex-1 items-center justify-center p-6 text-center'>
				<p className='text-muted-fg text-[13px]'>
					Пока нет операций. Нажмите кнопку +, чтобы записать первую.
				</p>
			</div>
		);
	}

	return (
		// [&>*:last-child_.border-b] означает «у последнего прямого потомка найди элементы с border-b»
		<ul className='create-card min-h-0 w-full flex-1 [&>*:last-child_.border-b]:border-b-0'>
			{visible.map((transaction) => (
				<li key={transaction.id}>
					<TransactionRow
						transaction={transaction}
						amount={formatMoney(Number(transaction.amount), currency)}
					/>
				</li>
			))}
		</ul>
	);
}
