'use client';

import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { TRANSACTION_TYPE } from '@/types';
import { CURRENCY, formatMoney, formatMoneyNumber } from '@/lib/money';

export function HomeBalanceCard({
	income: serverIncome,
	expense: serverExpense,
	serverTransactions,
}: {
	income: number;
	expense: number;
	serverTransactions: TRANSACTION_TYPE[];
}) {
	const { optimistic } = useOptimisticTransactions();

	let income = serverIncome;
	let expense = serverExpense;

	for (const opt of optimistic) {
		const old = serverTransactions.find((tx) => tx.id === opt.id);
		const nextAmount = Number(opt.amount);

		if (!old) {
			if (opt.type === 'income') income += nextAmount;
			else expense += nextAmount;
			continue;
		}

		const prevAmount = Number(old.amount);
		if (old.type === 'income') income -= prevAmount;
		else expense -= prevAmount;

		if (opt.type === 'income') income += nextAmount;
		else expense += nextAmount;
	}

	const balance = income - expense;

	return (
		<div className='balance-card'>
			<div className='flex flex-col'>
				<span className='mb-[5px] text-[13px] text-[#8e9aac]'>Месячный баланс</span>
				<h2 className='text-[42px] font-semibold tracking-[-.055em]'>
					{formatMoneyNumber(balance)}
					<span className='ml-2 text-[25px] text-[#99a7b8]'>{CURRENCY}</span>
				</h2>
			</div>
			<div className='border-input-border mt-[23px] flex flex-row gap-12 border-t pt-[18px]'>
				<div>
					<div className='flex items-center gap-x-1'>
						<span className='meta-dot income-dot'></span>
						<span className='text-[11px] text-[#77869a]'>Доход</span>
					</div>
					<span className='mt-[2px] text-[13px]'>{formatMoney(income)}</span>
				</div>
				<div>
					<div className='flex items-center gap-x-1'>
						<span className='meta-dot expense-dot'></span>
						<span className='text-[11px] text-[#77869a]'>Расход</span>
					</div>
					<span className='mt-[2px] text-[13px]'>{formatMoney(expense)}</span>
				</div>
			</div>
		</div>
	);
}
