import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import {
	getRange,
	isFuturePeriod,
	parsePeriod,
	periodComparisonCopy,
	periodHref,
	shift,
} from '@/lib/period';
import { PeriodHeader } from '@/components/PeriodHeader';
import { getExpenseBreakdown } from '@/app/(app)/actions';
import { ANALYTICS, MONTH } from '@/constants';
import BackButton from '@/components/ui/BackButton';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { ExpenseDonut } from '@/components/budget/ExpenseDonut';
import { formatMoneyNumber } from '@/lib/money';
import { AnalyticsFallback } from '@/app/(app)/budget/analytics/AnalyticsFallback';
import { SplitPage } from '@/components/pages/SplitPage';
import { SectionHeading } from '@/components/SectionHeading';
import { redirect } from 'next/navigation';

async function AnalyticsContent({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	await connection();

	const raw = await searchParams;

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id, currency, default_period')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	const currency = profile?.currency;

	const period = parsePeriod(raw, profile.default_period ?? MONTH);

	const rawPeriod = Array.isArray(raw.period) ? raw.period[0] : raw.period;
	const rawDate = Array.isArray(raw.date) ? raw.date[0] : raw.date;
	if (rawPeriod !== period.mode || rawDate !== period.date) {
		redirect(periodHref(period, ANALYTICS));
	}
	const previousPeriod = shift(period, -1);

	const { start } = getRange(period);
	const isFuture = isFuturePeriod(period, start);
	const copy = periodComparisonCopy(period.mode);

	const transactions = await getExpenseBreakdown(period);
	const previousMonthTransactions = await getExpenseBreakdown(previousPeriod);

	const current = transactions.total;
	const previous = previousMonthTransactions.total;

	const diff = current - previous;
	const increased = diff > 0;
	const decreased = diff < 0;
	const same = diff === 0;

	const hasComparison = !isFuture && previous > 0;
	const percent = hasComparison ? (diff / previous) * 100 : null;
	const percentLabel = percent ? Math.abs(percent).toFixed(1).replace('.', ',') : '';

	const itemsLength = transactions.items.length;

	return (
		<SplitPage
			header={
				<div className='flex flex-col gap-4'>
					<div className='flex items-end justify-between'>
						<BackButton />
						<h1 className='text-[24px] font-bold tracking-[-.04em]'>Аналитика</h1>
						<div className='w-[44px]'></div>
					</div>
					<PeriodHeader period={period} tab={ANALYTICS} />
				</div>
			}
			left={
				<div className='chart-card tablet:justify-start flex h-full min-h-0 flex-col items-center justify-center gap-4'>
					{itemsLength ? (
						<ExpenseDonut
							data={transactions.items}
							total={transactions.total}
							hint={copy.expensesHint}
						/>
					) : (
						<span>Нет расходов</span>
					)}
					{hasComparison && !same && !!itemsLength && (
						<div className='flex items-center gap-2'>
							<div
								className={`difference-pill ${increased ? 'bg-danger/50 text-danger' : decreased ? 'text-button' : 'text-muted-foreground'}`}>
								{decreased ? (
									<ArrowDown className='size-3' />
								) : increased ? (
									<ArrowUp className='size-3' />
								) : null}
								<span>{percentLabel}%</span>
							</div>
							<p className='text-muted-fg m-0 text-[11px]'>
								{decreased ? copy.less : increased ? copy.more : null}
							</p>
						</div>
					)}
					{!isFuture && previous === 0 && current > 0 && (
						<p className='text-muted-fg m-0 text-[11px]'>{copy.noPrevious}</p>
					)}
					{isFuture && <p className='text-muted-fg m-0 text-[11px]'>{copy.future}</p>}
				</div>
			}
			right={
				itemsLength ? (
					<div className='create-card flex h-full min-h-0 flex-col gap-4 overflow-hidden p-4'>
						<SectionHeading eyebrow='Распределение' title='По категориям' />
						<ul className='min-h-0 flex-1 overflow-y-auto'>
							{transactions.items.map((item, index) => {
								return (
									<li
										key={`${item?.name}_${index}`}
										className='border-input-border flex h-[48px] items-center justify-between border-b last:border-b-0'>
										<div className='flex items-center gap-4'>
											<div
												className='h-[7px] w-[7px] rounded'
												style={{ backgroundColor: item.color }}></div>
											<span className='text-[13px] font-bold'>{item.name}</span>
										</div>
										<div className='flex items-center gap-8'>
											<div className='flex items-center gap-1 text-[13px]'>
												<span>{formatMoneyNumber(item.value)}</span>
												<span>{currency}</span>
											</div>
											<span className='text-muted-fg text-[10px]'>{item.percent}%</span>
										</div>
									</li>
								);
							})}
						</ul>
					</div>
				) : null
			}
		/>
	);
}

export default function Analytics({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	return (
		<Suspense fallback={<AnalyticsFallback />}>
			<AnalyticsContent searchParams={searchParams} />
		</Suspense>
	);
}
