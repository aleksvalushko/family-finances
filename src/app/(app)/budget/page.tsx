import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { parsePeriod } from '@/lib/period';
import { PeriodHeader } from '@/components/activity/PeriodHeader';
import { PeriodAnalytics } from '@/components/budget/PeriodAnalytics';
import { getBudgetLimits } from '@/app/(app)/actions';
import { pluralLabel } from '@/lib/plural';
import { AddNewLimitButton } from '@/components/budget/AddNewLimitButton';
import { LimitCard } from '@/components/budget/LimitCard';
import { BUDGET } from '@/constants';
import { BudgetFallback } from '@/app/(app)/budget/BudgetFallback';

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
		<main className='flex min-h-0 flex-1 flex-col overflow-hidden px-4'>
			<header className='flex shrink-0 flex-col gap-4 pb-4'>
				<FamilyPagesHeader
					eyebrow='Месячный лимит'
					title='Бюджет'
					userName={user.user_metadata.name}
				/>
				<PeriodHeader period={period} tab={BUDGET} />
			</header>

			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					<PeriodAnalytics period={period} />
					<div className='flex w-full items-end justify-between'>
						<div className='flex flex-col justify-start'>
							<p className='eyebrow items-start'>
								{pluralLabel(limits.length, ['категория', 'категории', 'категорий'])}
							</p>
							<h1 className='text-[19px] tracking-[-.03em]'>Ваши лимиты</h1>
						</div>
						<AddNewLimitButton limits={limits} period={period} />
					</div>

					<div className='flex flex-col gap-[10px]'>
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
				</div>
			</div>
		</main>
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
