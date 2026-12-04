'use client';

import { Pie, PieChart, ResponsiveContainer } from 'recharts';
import { formatMoney } from '@/lib/money';

type Item = { name: string; value: number; color: string };

export function ExpenseDonut({ data, total, hint }: { data: Item[]; total: number; hint: string }) {
	return (
		<div className='relative mx-auto h-[220px] w-[220px]'>
			<ResponsiveContainer width='100%' height='100%'>
				<PieChart>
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
			</ResponsiveContainer>

			<div className='pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center'>
				<span className='text-[10px] tracking-[.12em] text-[#7e8b9d] uppercase'>Расходы</span>
				<span className='text-[22px] font-bold tracking-[-.03em]'>{formatMoney(total)}</span>
				<span className='text-[10px] text-[#7e8b9d]'>{hint}</span>
			</div>
		</div>
	);
}
