'use client';

import { capitalize, PERIOD, periodHref, periodLabel } from '@/lib/period';
import { ChartColumnDecreasing, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ANALYTICS } from '@/constants';

type PROPS = {
	period: PERIOD;
};

export function PeriodAnalytics({ period }: PROPS) {
	const { title } = periodLabel({ ...period, mode: 'month' });

	return (
		<Link href={periodHref(period, ANALYTICS)} className='analytics-button'>
			<div className='flex w-full flex-row items-center gap-4'>
				<div className='analytics-icon'>
					<ChartColumnDecreasing className='size-4' />
				</div>
				<div className='flex flex-col'>
					<span className='text-[10px] text-[#718296]'>Анализ расходов</span>
					<span className='mt-[3px] text-[13px] font-bold'>{`Аналитика за ${capitalize(title.split(' ')[0])}`}</span>
				</div>
			</div>
			<ChevronRight className='size-5' />
		</Link>
	);
}
