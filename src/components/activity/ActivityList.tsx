'use client';

import { TRANSACTION_TYPE, WHOSE_TRANSACTIONS } from '@/types';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { TransactionRow } from '@/components/family/TransactionRow';
import { periodLabel } from '@/lib/period';
import { usePreferences } from '@/context/PreferencesContext';
import { ALL, DEFAULT_CURRENCY, ME } from '@/constants';
import { useCurrentMember, useFamilyMembers } from '@/context/FamilyMembersContext';
import { useEffect, useMemo, useState } from 'react';
import { groupTransaction } from '@/lib/group-transactions';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { CircleX, Search } from 'lucide-react';
import TextField from '@/components/ui/TextField';
import { isSameTransactionRow, mergeTransactions } from '@/lib/transactions';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';

type PROPS = {
	transactions: TRANSACTION_TYPE[];
	start: string;
	end: string;
};

export function ActivityList({ transactions, start, end }: PROPS) {
	const preferences = usePreferences();
	const { optimistic, deletedIds, removeOptimistic, unmarkDeleted } = useOptimisticTransactions();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;
	const members = useFamilyMembers();
	const currentMember = useCurrentMember();
	const [who, setWho] = useState<WHOSE_TRANSACTIONS>(ALL);
	const [filter, setFilter] = useState<string>('');
	const [isSearchFocused, setIsSearchFocused] = useState<boolean>(false);
	const showFilter = members.length > 1;

	const merged = useMemo(() => {
		const periodOptimistic = optimistic.filter((row) => {
			const date = new Date(row.created_at);
			return date >= new Date(start) && date < new Date(end);
		});
		return mergeTransactions(transactions, periodOptimistic, deletedIds);
	}, [transactions, optimistic, deletedIds, start, end]);

	const visible = useMemo(() => {
		const source = merged.filter((item) => {
			const matchesWho = who !== ME || !currentMember || item.userId === currentMember.id;
			const matchesFilter =
				item.note?.trim().toLowerCase().includes(filter.toLowerCase()) ||
				item.categories?.name?.trim().toLowerCase().includes(filter.toLowerCase()) ||
				formatMoneyNumber(item.amount).includes(filter.replace('.', ','));
			return matchesWho && matchesFilter;
		});

		return groupTransaction(source);
	}, [merged, who, currentMember, filter]);

	useEffect(() => {
		for (const opt of optimistic) {
			const server = transactions.find((tx) => tx.id === opt.id);
			if (!server) continue;
			if (isSameTransactionRow(server, opt)) removeOptimistic(opt.id);
		}

		for (const id of deletedIds) {
			const server = transactions.find((tx) => tx.id === id);
			if (!server) unmarkDeleted(id);
		}
	}, [transactions, optimistic, deletedIds, removeOptimistic, unmarkDeleted]);

	return (
		<div className='flex flex-col gap-4'>
			<TextField
				placeholder='Поиск по категориям, заметкам и суммам'
				name='filter'
				value={filter ?? ''}
				className='tablet:max-w-[540px] w-full'
				onFocus={() => setIsSearchFocused(true)}
				onBlur={() => setIsSearchFocused(false)}
				onChange={(event) => setFilter?.(event.target.value)}
				leftIcon={
					<Search
						className={`${isSearchFocused ? 'text-button' : 'text-muted-foreground'} size-4`}
					/>
				}
				icon={
					filter ? (
						<button type='button' aria-label='Очистить' onClick={() => setFilter('')}>
							<CircleX className='size-5' />
						</button>
					) : null
				}
			/>
			{showFilter ? (
				<Tabs
					value={who}
					onValueChange={(value) => setWho(value as WHOSE_TRANSACTIONS)}
					className='tablet:max-w-[540px] w-full'>
					<TabsList className='bg-tabs h-[50px] w-full'>
						<TabsTrigger value={ALL}>Все</TabsTrigger>
						<TabsTrigger value={ME}>Мои</TabsTrigger>
					</TabsList>
				</Tabs>
			) : null}

			<span className='text-muted-fg text-[0.7rem]'>
				Смахните влево, чтобы редактировать или удалить запись
			</span>

			<ul className='tablet:grid tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-3 flex flex-col gap-4'>
				{visible.length ? (
					visible.map((transaction) => (
						<li key={transaction.key}>
							<div className='text-muted-fg flex flex-row justify-between text-[13px]'>
								<span>{periodLabel({ date: transaction.key, mode: 'day' })?.title}</span>
								<span className='text-[11px]'>
									{transaction.total > 0
										? `+${formatMoneyNumber(transaction.total)}`
										: formatMoneyNumber(transaction.total)}
									<span className='ml-1'>{currency}</span>
								</span>
							</div>
							<ul className='create-card mt-1 w-full overflow-hidden p-0 [&>*:last-child_.border-b]:border-b-0'>
								{transaction.items?.map((item) => (
									<li key={item.id}>
										<TransactionRow
											transaction={item}
											amount={formatMoney(Number(item.amount), currency)}
										/>
									</li>
								))}
							</ul>
						</li>
					))
				) : (
					<span>
						{who === ME && merged.length ? 'В этом периоде у вас нет операций' : 'Нет операций'}
					</span>
				)}
			</ul>
		</div>
	);
}
