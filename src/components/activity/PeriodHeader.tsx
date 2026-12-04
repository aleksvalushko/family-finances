'use client';

import { PERIOD, periodHref, periodLabel, shift } from '@/lib/period';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { usePeriodDrawer } from '@/context/PeriodDrawerContext';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import ButtonLoader from '@/components/ui/ButtonLoader';
import { PERIOD_TAB } from '@/types';

type PROPS = {
	period: PERIOD;
	tab: PERIOD_TAB;
};

export function PeriodHeader({ period, tab }: PROPS) {
	const { openChoose } = usePeriodDrawer();
	const { title, modeLabel } = periodLabel(period);
	const [isPending, startTransition] = useTransition();
	const router = useRouter();

	function go(delta: -1 | 1) {
		startTransition(() => {
			router.replace(periodHref(shift(period, delta), tab), { scroll: false });
		});
	}

	return (
		<div className='border-input-border flex flex-row items-center gap-4 rounded-[15px] border bg-[#0d1928] p-[0_5px]'>
			<Button
				type='button'
				className='w-[44px] bg-transparent p-0 text-[#cbd5e2] shadow-none disabled:bg-transparent'
				disabled={isPending}
				onClick={() => go(-1)}>
				<ChevronLeft className='size-5' />
			</Button>
			{isPending ? (
				<ButtonLoader />
			) : (
				<Button
					type='button'
					className='flex flex-col justify-center gap-0 bg-transparent text-[#cbd5e2] shadow-none'
					onClick={openChoose}>
					<span className='text-bold text-[15px]'>{title}</span>
					<span className='text-[9px] font-bold tracking-[.08em] text-[#66768a]'>{modeLabel}</span>
				</Button>
			)}
			<Button
				type='button'
				className='w-[44px] bg-transparent p-0 text-[#cbd5e2] shadow-none disabled:bg-transparent'
				disabled={isPending}
				onClick={() => go(1)}>
				<ChevronRight className='size-5' />
			</Button>
		</div>
	);
}
