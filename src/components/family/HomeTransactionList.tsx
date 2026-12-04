'use client';

import { TRANSACTION_TYPE } from '@/types';
import { TransactionRow } from '@/components/family/TransactionRow';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { formatMoney } from '@/lib/money';
import { useEffect } from 'react';

export function HomeTransactionList({
	serverTransactions,
	limit = 5,
}: {
	serverTransactions: TRANSACTION_TYPE[];
	limit: number;
}) {
	const { optimistic, removeOptimistic } = useOptimisticTransactions();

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

	return (
		// [&>*:last-child_.border-b] означает «у последнего прямого потомка найди элементы с border-b»
		<ul className='create-card w-full p-0 [&>*:last-child_.border-b]:border-b-0 [&>li:first-child]:overflow-hidden [&>li:first-child]:rounded-t-[22px] [&>li:last-child]:overflow-hidden [&>li:last-child]:rounded-b-[22px]'>
			{visible.map((transaction) => (
				<li key={transaction.id}>
					<TransactionRow
						transaction={transaction}
						amount={formatMoney(Number(transaction.amount))}
					/>
				</li>
			))}
		</ul>
	);
}
