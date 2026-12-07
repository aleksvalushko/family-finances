import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { parsePeriod } from '@/lib/period';
import { PeriodHeader } from '@/components/PeriodHeader';
import { PeriodAnalytics } from '@/components/budget/PeriodAnalytics';
import { getBudgetLimits } from '@/app/(app)/actions';
import { pluralLabel } from '@/lib/plural';
import { AddNewLimitButton } from '@/components/budget/AddNewLimitButton';
import { LimitCard } from '@/components/budget/LimitCard';
import { BUDGET } from '@/constants';
import { BudgetFallback } from '@/app/(app)/budget/BudgetFallback';
import { PageShell } from '@/components/PageShell';
import { SectionHeading } from '@/components/SectionHeading';

async function BudgetContent({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	await connection();

	const raw = await searchParams;
	const period = parsePeriod(raw);

	const limits = await getBudgetLimits(period);

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	return (
		<PageShell
			header={
				<div className='flex flex-col gap-4'>
					<FamilyPagesHeader
						eyebrow='Месячный лимит'
						title='Бюджет'
						userName={user.user_metadata.name}
					/>
					<PeriodHeader period={period} tab={BUDGET} />
				</div>
			}>
			<PeriodAnalytics period={period} />
			<div className='flex w-full items-end justify-between'>
				<SectionHeading
					eyebrow={pluralLabel(limits.length, ['категория', 'категории', 'категорий'])}
					title='Ваши лимиты'
					action={<AddNewLimitButton limits={limits} period={period} />}
				/>
			</div>

			<div className='tablet:grid tablet:grid-cols-2 tablet:gap-4 flex flex-col gap-4'>
				{limits.map((limit) => {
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
		</PageShell>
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
