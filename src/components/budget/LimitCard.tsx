'use client';

import { CATEGORY_TYPE } from '@/types';
import 'react-swipeable-list/dist/styles.css';
import { CategoryIcon } from '@/lib/category-icons';
import { formatMoneyNumber } from '@/lib/money';
import { useMemo } from 'react';
import { tone, width } from '@/lib/budget';
import { useLimitsDrawer } from '@/context/LimitsDrawerContext';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';

type PROPS = {
	category?: CATEGORY_TYPE | null;
	limit?: string;
	spent?: number;
	limitId?: string;
	interactive?: boolean;
};

export function LimitCard({ category, limit, spent, limitId, interactive = true }: PROPS) {
	const { openEdit } = useLimitsDrawer();
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const localLimit = limit ? limit : 0;
	const localSpent = spent || 0;
	const limitRemaining = useMemo(
		() => (localLimit && localSpent ? +localLimit - localSpent : 0),
		[localLimit, localSpent]
	);
	const limitTone = useMemo(() => tone(+localLimit, localSpent), [localLimit, localSpent]);
	const limitWidth = useMemo(() => width(+localLimit, localSpent), [localLimit, localSpent]);

	const textColor =
		limitTone === 'ok' ? 'text-button' : limitTone === 'warn' ? 'text-warn' : 'text-danger';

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
					className={`bg-surface-2 text-button flex h-[41px] w-[41px] items-center justify-center rounded-[13px] ${textColor}`}>
					<CategoryIcon name={category?.icon} className='size-5' />
				</span>
				<div className='flex flex-col'>
					<span className='text-[11px] font-bold'>{category?.name ?? '—'}</span>
					<span className='text-muted-fg text-[9px]'>Обновляется каждый месяц</span>
				</div>
				<span className='ml-auto flex gap-1 text-[12px] font-bold'>
					<span>{localLimit}</span>
					<span>{currency}</span>
				</span>
			</div>
			<div className='mt-3'>
				<div className='bg-surface-2 h-[6px] w-full overflow-hidden rounded-full'>
					<div
						className={`h-full rounded-full transition-[width] duration-300 ${
							limitTone === 'ok' ? 'bg-button' : limitTone === 'warn' ? 'bg-warn' : 'bg-danger'
						}`}
						style={{ width: `${limitWidth}%` }}
					/>
				</div>

				<div className='text-muted-fg mt-2 flex items-center justify-between text-[10px]'>
					<span>
						Потрачено {spent} {currency}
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
