'use client';

import { GROUPED_TRANSACTIONS } from '@/types';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { TransactionRow } from '@/components/family/TransactionRow';
import { periodLabel } from '@/lib/period';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';

type PROPS = {
	transactions: GROUPED_TRANSACTIONS;
};

export function ActivityList({ transactions }: PROPS) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	return (
		<ul className='tablet:grid tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-3 flex flex-col gap-4'>
			{transactions.length ? (
				<>
					{transactions.map((transaction) => (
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
					))}
				</>
			) : (
				<span>Нет операций</span>
			)}
		</ul>
	);
}
