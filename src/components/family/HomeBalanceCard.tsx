'use client';

import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { TRANSACTION_TYPE } from '@/types';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY, INCOME } from '@/constants';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

type PROPS = {
	carryOver: number;
	income: number;
	expense: number;
	serverTransactions: TRANSACTION_TYPE[];
};

export function HomeBalanceCard({
	carryOver: carryOver,
	income: serverIncome,
	expense: serverExpense,
	serverTransactions,
}: PROPS) {
	const { optimistic } = useOptimisticTransactions();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	let income = serverIncome;
	let expense = serverExpense;

	for (const opt of optimistic) {
		const old = serverTransactions.find((tx) => tx.id === opt.id);
		const nextAmount = Number(opt.amount);

		if (!old) {
			if (opt.type === INCOME) income += nextAmount;
			else expense += nextAmount;
			continue;
		}

		const prevAmount = Number(old.amount);
		if (old.type === INCOME) income -= prevAmount;
		else expense -= prevAmount;

		if (opt.type === INCOME) income += nextAmount;
		else expense += nextAmount;
	}

	const balance = carryOver + income - expense;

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
					<span>Подушка</span>
				</div>
				<div>
					<ChevronRight className='text-muted-fg size-4' />
				</div>
			</Link>
		</div>
	);
}
