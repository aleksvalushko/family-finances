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
		<div className='border-input-border bg-surface-1 tablet:w-[350px] flex flex-row items-center gap-4 rounded-[15px] border p-[0_5px]'>
			<Button
				type='button'
				variant='ghost'
				size='icon'
				className='text-muted-fg w-[44px] disabled:bg-transparent'
				disabled={isPending}
				onClick={() => go(-1)}>
				<ChevronLeft className='size-5' />
			</Button>
			{isPending ? (
				<div className='flex h-[50px] w-full items-center'>
					<ButtonLoader />
				</div>
			) : (
				<Button
					type='button'
					variant='soft'
					size='auto'
					className='text-muted-fg flex h-[50px] flex-col justify-center gap-0'
					onClick={openChoose}>
					<span className='text-bold text-[15px] text-white'>{title}</span>
					<span className='text-muted-fg text-[9px] font-bold tracking-[.08em]'>{modeLabel}</span>
				</Button>
			)}
			<Button
				type='button'
				variant='ghost'
				size='icon'
				className='text-muted-fg w-[44px] disabled:bg-transparent'
				disabled={isPending}
				onClick={() => go(1)}>
				<ChevronRight className='size-5' />
			</Button>
		</div>
	);
}
