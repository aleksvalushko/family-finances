import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { getRange, parsePeriod, shift } from '@/lib/period';
import { PeriodHeader } from '@/components/activity/PeriodHeader';
import { getExpenseBreakdown } from '@/app/(app)/actions';
import { ANALYTICS } from '@/constants';
import BackButton from '@/components/BackButton';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { ExpenseDonut } from '@/components/budget/ExpenseDonut';
import { CURRENCY, formatMoneyNumber } from '@/lib/money';

async function AnalyticsContent({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	await connection();

	const raw = await searchParams;
	const period = parsePeriod(raw);
	const previousPeriod = shift(period, -1);

	const { start } = getRange(period);
	const now = new Date();
	const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
	const isFutureMonth = start.getTime() > thisMonthStart.getTime();

	const transactions = await getExpenseBreakdown(period);
	const previousMonthTransactions = await getExpenseBreakdown(previousPeriod);

	const current = transactions.total;
	const previous = previousMonthTransactions.total;

	const diff = current - previous;
	const increased = diff > 0;
	const decreased = diff < 0;
	const same = diff === 0;

	const hasComparison = !isFutureMonth && previous > 0;
	const percent = hasComparison ? (diff / previous) * 100 : null;
	const percentLabel = percent ? Math.abs(percent).toFixed(1).replace('.', ',') : '';

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	return (
		<main className='flex min-h-0 flex-1 flex-col overflow-hidden px-4'>
			<header className='flex shrink-0 flex-col gap-4 pb-4'>
				<div className='flex items-end justify-between'>
					<BackButton />
					<h1 className='text-[24px] font-bold tracking-[-.04em]'>Аналитика</h1>
					<div className='w-[44px]'></div>
				</div>
				<PeriodHeader period={period} tab={ANALYTICS} />
			</header>

			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					<div className='chart-card'>
						{transactions.items.length ? (
							<ExpenseDonut data={transactions.items} total={transactions.total} />
						) : (
							<span>Нет расходов</span>
						)}
						{hasComparison && !same && (
							<div className='flex items-center gap-2'>
								<div
									className={`difference-pill ${increased ? 'bg-[#eb787ad1] text-[#96131a]' : decreased ? 'text-button' : 'text-muted-foreground'}`}>
									{decreased ? (
										<ArrowDown className='size-3' />
									) : increased ? (
										<ArrowUp className='size-3' />
									) : null}
									<span>{percentLabel}%</span>
								</div>
								<p className='m-0 text-[11px] text-[#7e8b9d]'>
									{decreased
										? 'меньше чем в предыдущем месяце'
										: increased
											? 'больше чем в предыдущем месяце'
											: null}
								</p>
							</div>
						)}
						{!isFutureMonth && previous === 0 && current > 0 && (
							<p className='m-0 text-[11px] text-[#7e8b9d]'>
								Нет расходов в предыдущем месяце для сравнения
							</p>
						)}

						{isFutureMonth && (
							<p className='m-0 text-[11px] text-[#7e8b9d]'>Этот месяц ещё не начался</p>
						)}
					</div>
					{transactions.items.length ? (
						<>
							<div className='flex w-full items-end justify-between'>
								<div className='flex flex-col justify-start'>
									<p className='eyebrow items-start'>Распределение</p>
									<h1 className='text-[19px] tracking-[-.03em]'>По категориям</h1>
								</div>
							</div>

							<ul className='legend-card w-full'>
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
													<span>{CURRENCY}</span>
												</div>
												<span className='text-[10px] text-[#758398]'>{item.percent}%</span>
											</div>
										</li>
									);
								})}
							</ul>
						</>
					) : null}
				</div>
			</div>
		</main>
	);
}

export default function Analytics({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	return (
		<Suspense fallback={null}>
			<AnalyticsContent searchParams={searchParams} />
		</Suspense>
	);
}
