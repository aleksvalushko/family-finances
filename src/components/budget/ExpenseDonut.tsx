'use client';

import { Pie, PieChart } from 'recharts';
import { formatMoney } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';

type Item = { name: string; value: number; color: string };

export function ExpenseDonut({ data, total, hint }: { data: Item[]; total: number; hint: string }) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	return (
		<div className='relative mx-auto h-[220px] w-[220px]'>
			<PieChart width={220} height={220}>
				<Pie
					data={data}
					dataKey='value'
					nameKey='name'
					innerRadius='80%'
					outerRadius='100%'
					paddingAngle={2}
					stroke='none'
				/>
			</PieChart>

			<div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center'>
				<span className='text-muted-fg text-[10px] tracking-[.12em] uppercase'>Расходы</span>
				<span className='text-[22px] font-bold tracking-[-.03em]'>
					{formatMoney(total, currency)}
				</span>
				<span className='text-muted-fg text-[10px]'>{hint}</span>
			</div>
		</div>
	);
}
