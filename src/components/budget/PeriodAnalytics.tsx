'use client';

import { PERIOD, periodHref, periodLabel } from '@/lib/period';
import { ChartColumnDecreasing, ChevronRight } from 'lucide-react';
import { ANALYTICS, DAY, MONTH } from '@/constants';
import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import ButtonLoader from '@/components/ui/ButtonLoader';

type PROPS = {
	period: PERIOD;
};

export function PeriodAnalytics({ period }: PROPS) {
	const { title } = periodLabel(period);
	const [isPending, startTransition] = useTransition();
	const router = useRouter();

	let suffix: string;
	if (period.mode === DAY) {
		// Сегодня / Вчера → в нижний регистр; иначе оставьте title как есть
		suffix = title === 'Сегодня' || title === 'Вчера' ? title.toLowerCase() : title;
	} else if (period.mode === MONTH) {
		// только месяц: первое слово из "Декабрь 2026"
		suffix = title.split(' ')[0];
	} else {
		suffix = title; // год
	}

	const label = `Аналитика за ${suffix}`;

	function go() {
		startTransition(() => {
			router.push(periodHref(period, ANALYTICS));
		});
	}

	return isPending ? (
		<ButtonLoader />
	) : (
		<Button
			type='button'
			variant='soft'
			size='auto'
			className='analytics-button tablet:w-[540px]'
			onClick={go}>
			<div className='flex w-full flex-row items-center gap-4'>
				<div className='analytics-icon'>
					<ChartColumnDecreasing className='size-4' />
				</div>
				<div className='flex flex-col'>
					<span className='text-muted-fg text-[10px]'>Анализ расходов</span>
					<span className='mt-[3px] text-[13px] font-bold text-white'>{label}</span>
				</div>
			</div>
			<ChevronRight className='text-muted-fg size-5' />
		</Button>
	);
}
