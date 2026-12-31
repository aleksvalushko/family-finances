'use client';

import { DEFAULT_CURRENCY, EXPENSE } from '@/constants';
import { useFamilyMembers } from '@/context/FamilyMembersContext';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { usePreferences } from '@/context/PreferencesContext';
import { formatMoney } from '@/lib/money';
import { currentMonth } from '@/lib/period';
import { getShortName } from '@/lib/shortName';
import { MONTH_TRANSACTION_TYPE } from '@/types';
import { SectionHeading } from '@/components/SectionHeading';
import { useMemo } from 'react';

type PROPS = {
	monthTransactions: MONTH_TRANSACTION_TYPE[];
};

export function HomePeopleSpend({ monthTransactions }: PROPS) {
	const members = useFamilyMembers();
	const { optimistic, deletedIds } = useOptimisticTransactions();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const month = new Intl.DateTimeFormat('ru-RU', { month: 'long' }).format(new Date());

	const items = useMemo(() => {
		const { start, end } = currentMonth();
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

		const spentByUser = new Map<string, number>();

		for (const row of byId.values()) {
			const date = new Date(row.createdAt);
			if (date < start || date >= end) continue;
			if (row.type !== EXPENSE) continue;

			spentByUser.set(row.userId, (spentByUser.get(row.userId) ?? 0) + row.amount);
		}

		const total = [...spentByUser.values()].reduce((sum, value) => sum + value, 0);

		return members.map((member) => {
			const spent = spentByUser.get(member.id) ?? 0;

			return {
				...member,
				spent,
				percent: total > 0 ? Math.round((spent / total) * 100) : 0,
			};
		});
	}, [monthTransactions, optimistic, members, deletedIds]);

	if (members.length <= 1) return null;

	return (
		<div className='flex shrink-0 flex-col gap-4'>
			<SectionHeading eyebrow={month} title='По членам семьи' />
			<ul className='create-card w-full overflow-hidden p-0'>
				{items.map((member) => (
					<li
						key={member.id}
						className='border-input-border flex flex-col gap-2 border-b px-[14px] py-[12px] last:border-b-0'>
						<div className='flex items-center gap-2'>
							<span
								className='member-avatar'
								style={{ backgroundColor: member.color.bg, color: member.color.fg }}>
								{member.displayName ? getShortName(member.displayName) : '?'}
							</span>
							<div className='flex min-w-0 flex-1 flex-col'>
								<span className='truncate text-[13px] font-bold'>{member.displayName}</span>
								<span className='text-muted-fg text-[10px]'>
									{member.isMe ? 'Вы' : 'Член семьи'}
								</span>
							</div>
							<div className='flex shrink-0 flex-col items-end'>
								<span className='text-[13px] font-semibold'>
									{formatMoney(member.spent, currency)}
								</span>
								<span className='text-muted-fg text-[10px]'>{member.percent}%</span>
							</div>
						</div>
						<div className='bg-surface-2 h-[6px] w-full overflow-hidden rounded-full'>
							<div
								className='h-full rounded-full transition-[width] duration-300'
								style={{
									width: `${member.percent}%`,
									backgroundColor: member.color.fg,
								}}
							/>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
