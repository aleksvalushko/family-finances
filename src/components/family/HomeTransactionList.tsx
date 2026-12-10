'use client';

import { TRANSACTION_TYPE } from '@/types';
import { TransactionRow } from '@/components/family/TransactionRow';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { formatMoney } from '@/lib/money';
import { useEffect } from 'react';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';

export function HomeTransactionList({
	serverTransactions,
	limit = 5,
}: {
	serverTransactions: TRANSACTION_TYPE[];
	limit: number;
}) {
	const { optimistic, removeOptimistic } = useOptimisticTransactions();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const serverIds = new Set(serverTransactions.map((tx) => tx.id));

	// временные, которых сервер ещё не прислал
	const onlyOptimistic = optimistic.filter((tx) => !serverIds.has(tx.id));

	// серверные: если есть правка в optimistic — берём её
	const fromServer = serverTransactions.map(
		(tx) => optimistic.find((item) => item.id === tx.id) ?? tx
	);

	const visible = [...onlyOptimistic, ...fromServer].slice(0, limit);

	useEffect(() => {
		for (const opt of optimistic) {
			const server = serverTransactions.find((tx) => tx.id === opt.id);
			if (!server) continue;

			const same =
				Number(server.amount) === Number(opt.amount) &&
				server.type === opt.type &&
				(server.categoryId ?? null) === (opt.categoryId ?? null) &&
				(server.note ?? null) === (opt.note ?? null);

			if (same) removeOptimistic(opt.id);
		}
	}, [serverTransactions, optimistic, removeOptimistic]);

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
