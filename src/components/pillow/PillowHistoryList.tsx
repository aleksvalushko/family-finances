'use client';

import { PillowRow } from '@/components/pillow/PillowRow';
import { formatMoney, formatMoneyNumber } from '@/lib/money';
import { DEFAULT_CURRENCY } from '@/constants';
import { PILLOW } from '@/types';
import { usePreferences } from '@/context/PreferencesContext';
import { useEffect, useMemo } from 'react';
import { groupPillow, isSamePillowRow, mergePillowRows } from '@/lib/pillow';
import { periodLabel } from '@/lib/period';
import { useOptimisticPillow } from '@/context/OptimisticPillowContext';

export function PillowHistoryList({ rows }: { rows: PILLOW[] }) {
	const preferences = usePreferences();
	const { optimistic, deletedIds, removeOptimistic, unmarkDeleted } = useOptimisticPillow();

	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const merged = useMemo(
		() => mergePillowRows(rows, optimistic, deletedIds),
		[rows, optimistic, deletedIds]
	);
	const visible = useMemo(() => groupPillow(merged), [merged]);

	useEffect(() => {
		for (const opt of optimistic) {
			const server = rows.find((row) => row.id === opt.id);
			if (!server) continue;
			if (isSamePillowRow(server, opt)) removeOptimistic(opt.id);
		}

		for (const id of deletedIds) {
			const server = rows.find((row) => row.id === id);
			if (!server) unmarkDeleted(id);
		}
	}, [rows, optimistic, deletedIds, removeOptimistic, unmarkDeleted]);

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
					<span className='text-muted-fg'>{merged.length ? '' : 'В вашей копилке пока пусто'}</span>
				)}
			</ul>
		</div>
	);
}
