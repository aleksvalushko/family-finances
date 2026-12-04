'use client';

import { CATEGORY_TYPE } from '@/types';
import 'react-swipeable-list/dist/styles.css';
import { CategoryIcon } from '@/lib/category-icons';
import { CURRENCY, formatMoneyNumber } from '@/lib/money';
import { useMemo } from 'react';
import { tone, width } from '@/lib/budget';
import { useLimitsDrawer } from '@/context/LimitsDrawerContext';

type PROPS = {
	category?: CATEGORY_TYPE | null;
	limit?: string;
	spent?: number;
	limitId?: string;
	interactive?: boolean;
};

export function LimitCard({ category, limit, spent, limitId, interactive = true }: PROPS) {
	const { openEdit } = useLimitsDrawer();

	const localLimit = limit ? limit : 0;
	const localSpent = spent || 0;
	const limitRemaining = useMemo(
		() => (localLimit && localSpent ? +localLimit - localSpent : 0),
		[localLimit, localSpent]
	);
	const limitTone = useMemo(() => tone(+localLimit, localSpent), [localLimit, localSpent]);
	const limitWidth = useMemo(() => width(+localLimit, localSpent), [localLimit, localSpent]);

	const textColor =
		limitTone === 'ok'
			? 'text-[#2dd4bf]'
			: limitTone === 'warn'
				? 'text-[#eab308]'
				: 'text-[#f87171]';

	return (
		<div
			className='limit-card'
			onClick={() => {
				if (!interactive || !category?.id || !limitId) return;
				openEdit({
					limitId,
					categoryId: category.id,
					amount: Number(limit),
				});
			}}>
			<div className='flex items-center gap-2'>
				<span
					className={`flex h-[41px] w-[41px] items-center justify-center rounded-[13px] bg-[#192a3d] text-[#34d399] ${textColor}`}>
					<CategoryIcon name={category?.icon} className='size-5' />
				</span>
				<div className='flex flex-col'>
					<span className='text-[11px] font-bold'>{category?.name ?? '—'}</span>
					<span className='text-[9px] text-[#617187]'>Обновляется каждый месяц</span>
				</div>
				<span className='ml-auto flex gap-1 text-[12px] font-bold'>
					<span>{localLimit}</span>
					<span>{CURRENCY}</span>
				</span>
			</div>
			<div className='mt-3'>
				<div className='h-[6px] w-full overflow-hidden rounded-full bg-[#1a2a3d]'>
					<div
						className={`h-full rounded-full transition-[width] duration-300 ${
							limitTone === 'ok'
								? 'bg-[#2dd4bf]'
								: limitTone === 'warn'
									? 'bg-[#eab308]'
									: 'bg-[#f87171]'
						}`}
						style={{ width: `${limitWidth}%` }}
					/>
				</div>

				<div className='mt-2 flex items-center justify-between text-[10px] text-[#718296]'>
					<span>
						Потрачено {spent} {CURRENCY}
					</span>
					<span className={textColor}>
						{limitRemaining === 0
							? `${formatMoneyNumber(Number(localLimit))} осталось`
							: limitRemaining > 0
								? `${formatMoneyNumber(limitRemaining)} осталось`
								: `Превышено на ${formatMoneyNumber(limitRemaining)}`}
					</span>
				</div>
			</div>
		</div>
	);
}
