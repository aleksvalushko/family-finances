'use client';

import { useState, useTransition } from 'react';
import { ACTIVITY, ANALYTICS, BUDGET, DAY, MONTH, YEAR } from '@/constants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { parsePeriod, PERIOD, periodHref, periodLabel, snap } from '@/lib/period';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { PeriodDayPicker } from '@/components/activity/PeriodDayPicker';
import { PeriodMonthPicker } from '@/components/activity/PeriodMonthPicker';
import { PeriodYearPicker } from '@/components/activity/PeriodYearPicker';
import ButtonLoader from '@/components/ui/ButtonLoader';
import { PERIOD_MODE, PERIOD_TAB } from '@/types';

function tabFromPath(pathname: string): PERIOD_TAB {
	if (pathname.startsWith('/budget/analytics')) return ANALYTICS;
	if (pathname === '/budget') return BUDGET;
	return ACTIVITY;
}

export function ActivityDrawerForm({ closeAction }: { closeAction: () => void }) {
	const searchParams = useSearchParams();
	const periodFromUrl = parsePeriod({
		period: searchParams.get('period') ?? undefined,
		date: searchParams.get('date') ?? undefined,
	});
	const router = useRouter();
	const [isPending, startTransition] = useTransition();
	const pathname = usePathname();
	const tab = tabFromPath(pathname);
	const monthOnly = tab === BUDGET;

	const [draft, setDraft] = useState<PERIOD>(periodFromUrl);

	async function choosePeriod() {
		startTransition(() => {
			router.replace(periodHref(draft, tab), { scroll: false });
			closeAction();
		});
	}

	return (
		<div className='flex min-h-0 flex-col px-2'>
			<div className='min-h-0 flex-1 overflow-y-auto'>
				<Tabs
					value={draft.mode}
					defaultValue={MONTH}
					onValueChange={(value) => {
						setDraft((prev) => snap({ mode: value as PERIOD_MODE, date: prev.date }));
					}}>
					<TabsList className='bg-tabs mt-[15px] h-[50px] w-full'>
						{!monthOnly && <TabsTrigger value={DAY}>День</TabsTrigger>}
						<TabsTrigger value={MONTH}>Месяц</TabsTrigger>
						{!monthOnly && <TabsTrigger value={YEAR}>Год</TabsTrigger>}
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
			</div>
			<div className='border-input-border mt-5 flex flex-row items-center justify-between gap-8 border-t-2 pt-5'>
				<div className='flex flex-col'>
					<span className='text-muted-fg text-[9px] font-bold tracking-[.12em]'>Выбрано</span>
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
