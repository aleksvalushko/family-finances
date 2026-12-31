'use client';

import { PillowRow } from '@/components/pillow/PillowRow';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { DEFAULT_CURRENCY } from '@/constants';
import { PILLOW } from '@/types';
import { usePreferences } from '@/context/PreferencesContext';
import { useMemo } from 'react';
import { groupPillow } from '@/lib/pillow';
import { periodLabel } from '@/lib/period';

export function PillowHistoryList({ rows }: { rows: PILLOW[] }) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const visible = useMemo(() => groupPillow(rows), [rows]);

	return (
		<div>
			<h1 className='text-[19px] tracking-[-.03em]'>История операций</h1>
			<ul className='tablet:grid tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-3 flex flex-col gap-4'>
				{visible.length ? (
					visible.map((pillow) => (
						<li key={pillow.key}>
							<div className='text-muted-fg flex flex-row justify-between text-[13px]'>
								<span>{periodLabel({ date: pillow.key, mode: 'day' })?.title}</span>
								<span className='text-[11px]'>
									{pillow.total > 0
										? `+${formatMoneyNumber(pillow.total)}`
										: formatMoneyNumber(pillow.total)}
									<span className='ml-1'>{currency}</span>
								</span>
							</div>
							<ul className='create-card mt-1 w-full overflow-hidden p-0 [&>*:last-child_.border-b]:border-b-0'>
								{pillow.items.map((item) => (
									<li key={item.id}>
										<PillowRow pillow={item} amount={formatMoney(Number(item.amount), currency)} />
									</li>
								))}
							</ul>
						</li>
					))
				) : (
					<span>{rows.length ? '' : 'У вас пока нет операций'}</span>
				)}
			</ul>
		</div>
	);
}
