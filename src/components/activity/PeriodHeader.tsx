'use client';

import { PERIOD, periodHref, periodLabel, shift } from '@/lib/period';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import { usePeriodDrawer } from '@/context/PeriodDrawerContext';

type PROPS = {
	period: PERIOD;
};

export function PeriodHeader({ period }: PROPS) {
	const { openChoose } = usePeriodDrawer();
	const { title, modeLabel } = periodLabel(period);

	return (
		<div className='border-input-border flex flex-row items-center gap-4 rounded-[15px] border bg-[#0d1928] p-[0_5px]'>
			<Link href={periodHref(shift(period, -1))} replace scroll={false}>
				<ChevronLeft />
			</Link>
			<Button
				type='button'
				className='flex flex-col justify-center gap-0 bg-transparent text-[#cbd5e2] shadow-none'
				onClick={openChoose}>
				<span className='text-bold text-[15px]'>{title}</span>
				<span className='text-[9px] font-bold tracking-[.08em] text-[#66768a]'>{modeLabel}</span>
			</Button>
			<Link href={periodHref(shift(period, 1))} replace scroll={false}>
				<ChevronRight />
			</Link>
		</div>
	);
}
