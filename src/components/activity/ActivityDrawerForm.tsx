'use client';

import { useState, useTransition } from 'react';
import { ACTIVITY, DAY, MONTH, YEAR } from '@/constants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { parsePeriod, PERIOD, PERIOD_MODE, periodHref, periodLabel, snap } from '@/lib/period';
import { useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { PeriodDayPicker } from '@/components/activity/PeriodDayPicker';
import { PeriodMonthPicker } from '@/components/activity/PeriodMonthPicker';
import { PeriodYearPicker } from '@/components/activity/PeriodYearPicker';
import ButtonLoader from '@/components/ui/ButtonLoader';

export function ActivityDrawerForm({ closeAction }: { closeAction: () => void }) {
	const searchParams = useSearchParams();
	const periodFromUrl = parsePeriod({
		period: searchParams.get('period') ?? undefined,
		date: searchParams.get('date') ?? undefined,
	});
	const router = useRouter();
	const [isPending, startTransition] = useTransition();

	const [draft, setDraft] = useState<PERIOD>(periodFromUrl);

	async function choosePeriod() {
		startTransition(() => {
			router.replace(periodHref(draft, ACTIVITY), { scroll: false });
			closeAction();
		});
	}

	return (
		<div>
			<Tabs
				value={draft.mode}
				defaultValue={MONTH}
				onValueChange={(value) => {
					setDraft((prev) => snap({ mode: value as PERIOD_MODE, date: prev.date }));
				}}>
				<TabsList className='bg-tabs mt-[15px] h-[50px] w-full'>
					<TabsTrigger value={DAY}>День</TabsTrigger>
					<TabsTrigger value={MONTH}>Месяц</TabsTrigger>
					<TabsTrigger value={YEAR}>Год</TabsTrigger>
				</TabsList>
				<TabsContent value={DAY}>
					<PeriodDayPicker draft={draft} onChangeAction={setDraft} />
				</TabsContent>
				<TabsContent value={MONTH}>
					<PeriodMonthPicker draft={draft} onChangeAction={setDraft} />
				</TabsContent>
				<TabsContent value={YEAR}>
					<PeriodYearPicker draft={draft} onChangeAction={setDraft} />
				</TabsContent>
			</Tabs>
			<div className='border-input-border mt-5 flex flex-row items-center justify-between gap-8 border-t-2 pt-5'>
				<div className='flex flex-col'>
					<span className='text-[9px] font-bold tracking-[.12em] text-[#5d6c80]'>Выбрано</span>
					<span className='text-[12px]'>{periodLabel(draft).title}</span>
				</div>
				<Button type='button' className='w-[60%]' disabled={isPending} onClick={choosePeriod}>
					{isPending ? (
						<ButtonLoader />
					) : (
						<>
							Применить <Check className='size-4' />
						</>
					)}
				</Button>
			</div>
		</div>
	);
}
