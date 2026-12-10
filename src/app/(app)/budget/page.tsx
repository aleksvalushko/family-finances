import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { parsePeriod, periodHref, snap } from '@/lib/period';
import { PeriodHeader } from '@/components/PeriodHeader';
import { PeriodAnalytics } from '@/components/budget/PeriodAnalytics';
import { getBudgetLimits } from '@/app/(app)/actions';
import { pluralLabel } from '@/lib/plural';
import { AddNewLimitButton } from '@/components/budget/AddNewLimitButton';
import { LimitCard } from '@/components/budget/LimitCard';
import { BUDGET, DAY, MONTH } from '@/constants';
import { BudgetFallback } from '@/app/(app)/budget/BudgetFallback';
import { StackPage } from '@/components/pages/StackPage';
import { SectionHeading } from '@/components/SectionHeading';
import { redirect } from 'next/navigation';
import { format } from 'date-fns';

async function BudgetContent({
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
		.select('family_id, default_period, display_name')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	const parsed = parsePeriod(raw, MONTH);
	const period = snap({ mode: MONTH, date: parsed.date });
	const analyticsMode = profile.default_period ?? MONTH;
	const analyticsPeriod = snap({
		mode: analyticsMode,
		date: analyticsMode === DAY ? format(new Date(), 'dd-MM-yyyy') : period.date,
	});

	const rawPeriod = Array.isArray(raw.period) ? raw.period[0] : raw.period;
	const rawDate = Array.isArray(raw.date) ? raw.date[0] : raw.date;
	if (rawPeriod !== period.mode || rawDate !== period.date) {
		redirect(periodHref(period, BUDGET));
	}

	const limits = await getBudgetLimits(period);

	return (
		<StackPage
			header={
				<div className='flex flex-col gap-4'>
					<FamilyPagesHeader
						eyebrow='Месячный лимит'
						title='Бюджет'
						userName={profile?.display_name ?? ''}
					/>
					<PeriodHeader period={period} tab={BUDGET} />
				</div>
			}>
			<PeriodAnalytics period={analyticsPeriod} />
			<div className='flex w-full items-end justify-between'>
				<SectionHeading
					eyebrow={pluralLabel(limits.length, ['категория', 'категории', 'категорий'])}
					title='Ваши лимиты'
					action={<AddNewLimitButton limits={limits} period={period} />}
				/>
			</div>

			<div className='tablet:grid tablet:grid-cols-2 tablet:gap-4 flex flex-col gap-4'>
				{limits.map((limit) => {
					if (!limit.categories) return null;

					const category = {
						id: limit.categoryId,
						name: limit.categories.name,
						icon: limit.categories.icon,
						type: limit.categories.type,
					};

					return (
						<LimitCard
							key={limit.id}
							category={category}
							limit={String(limit?.amount)}
							spent={limit.spent}
							limitId={limit.id}
						/>
					);
				})}
			</div>
		</StackPage>
	);
}

export default function Budget({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	return (
		<Suspense fallback={<BudgetFallback />}>
			<BudgetContent searchParams={searchParams} />
		</Suspense>
	);
}
