'use client';

import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { TRANSACTION_TYPE } from '@/types';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';

type PROPS = {
	carryOver: number;
	income: number;
	expense: number;
	serverTransactions: TRANSACTION_TYPE[];
}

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

	const balance = carryOver + income - expense;

	return (
		<div className="balance-card tablet:h-full tablet:flex-1 tablet:justify-center justify-between">
			<div className="flex flex-col">
				<span className="text-muted-fg mb-[5px] text-[13px]">Месячный баланс</span>
				<h2 className="text-[42px] font-semibold tracking-[-.055em]">
					{formatMoneyNumber(balance)}
					<span className="text-muted-fg ml-2 text-[25px]">{currency}</span>
				</h2>
			</div>
			<div className="border-input-border mt-[23px] border-t">
				{carryOver && <div className='pt-[18px]'>
					<div className="flex items-center gap-x-1">
						<span className="meta-dot carry-over-dot"></span>
						<span className="text-muted-fg text-[11px]">Перенос остатка</span>
					</div>
					<span className="mt-[2px] text-[13px]">{formatMoney(carryOver, currency)}</span>
				</div>}
				<div className='flex flex-row gap-12 pt-[18px]'>
					<div>
						<div className="flex items-center gap-x-1">
							<span className="meta-dot income-dot"></span>
							<span className="text-muted-fg text-[11px]">Доход</span>
						</div>
						<span className="mt-[2px] text-[13px]">{formatMoney(income, currency)}</span>
					</div>
					<div>
						<div className="flex items-center gap-x-1">
							<span className="meta-dot expense-dot"></span>
							<span className="text-muted-fg text-[11px]">Расход</span>
						</div>
						<span className="mt-[2px] text-[13px]">{formatMoney(expense, currency)}</span>
					</div>
				</div>
			</div>
		</div>
	);
}
