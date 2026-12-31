'use client';

import { formatMoneyNumber } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY, DEPOSIT, WITHDRAW } from '@/constants';
import { MoveDownRight, MoveUpRight, ShieldCheck } from 'lucide-react';
import { usePillowDrawer } from '@/context/PillowDrawerContext';
import Button from '@/components/ui/Button';
import { PILLOW } from '@/types';
import { useOptimisticPillow } from '@/context/OptimisticPillowContext';
import { useMemo } from 'react';
import { getPillowTotalAmount } from '@/lib/pillow';
import { mergePillowRows } from '@/lib/pillow';

export function PillowCard({ rows }: { rows: PILLOW[] }) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;
	const { openCreate } = usePillowDrawer();
	const { optimistic, deletedIds } = useOptimisticPillow();

	const total = useMemo(() => {
		const merged = mergePillowRows(rows, optimistic, deletedIds);
		return getPillowTotalAmount(merged);
	}, [rows, optimistic, deletedIds]);

	return (
		<div className='balance-card tablet:flex-1 justify-between'>
			<div className='p-[1.56rem_1.5rem_0]'>
				<div className='flex flex-col'>
					<div className='flex flex-row items-center justify-between'>
						<span className='text-muted-fg mb-[5px] text-[13px]'>Общая сумма</span>
						<div className='settings-icon border-button h-[36px] w-[36px] shrink-0 border'>
							<ShieldCheck className='size-5' />
						</div>
					</div>
					<h2 className='text-[3rem] font-bold tracking-[-.055em]'>
						{formatMoneyNumber(total)}
						<span className='text-muted-fg ml-2 text-[25px]'>{currency}</span>
					</h2>
					<h3 className='text-muted-fg text-sm'>Каждый откладывает свою часть, сумма общая</h3>
					<div className='flex w-full flex-row gap-4 py-5'>
						<Button
							type='button'
							size='auto'
							className='text-muted h-[52px] rounded-[15px] text-sm'
							onClick={() => openCreate(DEPOSIT)}>
							<MoveDownRight className='size-4' />
							Отложить
						</Button>
						<Button
							type='button'
							variant='ghost'
							size='auto'
							className='text-foreground bg-surface-1 border-input-border h-[52px] rounded-[15px] border text-sm'
							onClick={() => openCreate(WITHDRAW)}>
							<MoveUpRight className='size-4' />
							Забрать
						</Button>
					</div>
				</div>
			</div>
		</div>
	);
}
