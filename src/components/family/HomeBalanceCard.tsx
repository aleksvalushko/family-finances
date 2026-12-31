'use client';

import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY, INCOME } from '@/constants';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useOptimisticPillow } from '@/context/OptimisticPillowContext';
import { useEffect, useMemo } from 'react';
import { getPillowTotalAmount, isSamePillowRow, mergePillowRows } from '@/lib/pillow';
import { MONTH_TRANSACTION_TYPE, PILLOW } from '@/types';
import { currentMonth } from '@/lib/period';

type PROPS = {
	carryOver: number;
	serverPillowRows: PILLOW[];
	monthTransactions: MONTH_TRANSACTION_TYPE[];
};

export function HomeBalanceCard({
	carryOver: carryOver,
	serverPillowRows,
	monthTransactions,
}: PROPS) {
	const { optimistic, deletedIds } = useOptimisticTransactions();
	const {
		optimistic: optimisticPillow,
		deletedIds: deletedPillowIds,
		removeOptimistic,
		unmarkDeleted,
	} = useOptimisticPillow();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const pillowTotal = useMemo(() => {
		const merged = mergePillowRows(serverPillowRows, optimisticPillow, deletedPillowIds);
		return getPillowTotalAmount(merged);
	}, [serverPillowRows, optimisticPillow, deletedPillowIds]);

	let income = 0;
	let expense = 0;

	const deleted = new Set(deletedIds);
	const byId = new Map(
		monthTransactions.filter((row) => !deleted.has(row.id)).map((row) => [row.id, row])
	);

	for (const opt of optimistic) {
		if (deleted.has(opt.id)) continue;
		byId.set(opt.id, {
			id: opt.id,
			userId: opt.userId,
			amount: Number(opt.amount),
			type: opt.type,
			createdAt: opt.created_at,
		});
	}

	const { start, end } = currentMonth();

	for (const row of byId.values()) {
		const date = new Date(row.createdAt);
		if (date < start || date >= end) continue;
		if (row.type === INCOME) income += Number(row.amount);
		else expense += Number(row.amount);
	}

	useEffect(() => {
		for (const opt of optimisticPillow) {
			const server = serverPillowRows.find((row) => row.id === opt.id);
			if (!server) continue;
			if (isSamePillowRow(server, opt)) removeOptimistic(opt.id);
		}

		for (const id of deletedPillowIds) {
			const server = serverPillowRows.find((row) => row.id === id);
			if (!server) unmarkDeleted(id);
		}
	}, [serverPillowRows, optimisticPillow, deletedPillowIds, removeOptimistic, unmarkDeleted]);

	const balance = carryOver + income - expense - pillowTotal;

	return (
		<div className='balance-card tablet:flex-1 tablet:justify-center justify-between'>
			<div className='p-[1.56rem_1.5rem_0]'>
				<div className='border-input-border flex flex-col border-b'>
					<span className='text-muted-fg mb-[5px] text-[13px]'>Месячный баланс</span>
					<h2 className='text-[3rem] font-bold tracking-[-.055em]'>
						{formatMoneyNumber(balance)}
						<span className='text-muted-fg ml-2 text-[25px]'>{currency}</span>
					</h2>
				</div>
			</div>
			<div className='mt-[23px] p-[1.125rem_1.5rem_0]'>
				<div className='border-input-border flex flex-row flex-wrap gap-4 border-b pb-4'>
					{!!carryOver && (
						<div>
							<div className='flex items-center gap-x-1'>
								<span className='text-muted-fg text-[0.8rem]'>Перенос остатка</span>
							</div>
							<span className='text-sidebar-primary mt-[2px] text-[0.9rem]'>
								{formatMoney(carryOver, currency)}
							</span>
						</div>
					)}
					<div>
						<div className='flex items-center gap-x-1'>
							<span className='text-muted-fg text-[0.8rem]'>Доход</span>
						</div>
						<span className='text-button mt-[2px] text-[0.9rem]'>
							{formatMoney(income, currency)}
						</span>
					</div>
					<div>
						<div className='flex items-center gap-x-1'>
							<span className='text-muted-fg text-[0.8rem]'>Расход</span>
						</div>
						<span className='text-expense mt-[2px] text-[0.9rem]'>
							{formatMoney(expense, currency)}
						</span>
					</div>
				</div>
			</div>
			<Link
				href='/pillow'
				className='hover:bg-surface-2 flex flex-row items-center justify-between gap-4 bg-transparent p-[0.75rem_1.5rem]'>
				<div className='flex flex-row items-center gap-2'>
					<div className='settings-icon h-[36px] w-[36px] shrink-0'>
						<ShieldCheck className='size-5' />
					</div>
					<span>Копилка</span>
				</div>
				<div className='flex flex-row items-center gap-2'>
					<span className='text-button'>{formatMoney(pillowTotal, currency)}</span>
					<ChevronRight className='text-muted-fg size-4' />
				</div>
			</Link>
		</div>
	);
}
