import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { getRange, parsePeriod } from '@/lib/period';
import { mapTransactions } from '@/lib/transactions';
import { ActivityList } from '@/components/activity/ActivityList';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { PeriodHeader } from '@/components/PeriodHeader';
import { ActivityFallback } from '@/app/(app)/activity/ActivityFallback';
import { ACTIVITY, MONTH } from '@/constants';
import { StackPage } from '@/components/pages/StackPage';

async function ActivityContent({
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

	const period = parsePeriod(raw, profile.default_period ?? MONTH);

	const { start, end } = getRange(period);

	const { data: rows } = await supabase
		.from('transactions')
		.select('id, user_id, amount, type, note, created_at, categories(name, icon), category_id')
		.eq('family_id', profile.family_id)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString())
		.order('created_at', { ascending: false });

	const transactions = mapTransactions(rows ?? []);

	return (
		<StackPage
			header={
				<div className='flex flex-col gap-4'>
					<FamilyPagesHeader
						eyebrow='Все транзакции'
						title='Активность'
						userName={profile?.display_name ?? ''}
					/>
					<PeriodHeader period={period} tab={ACTIVITY} />
				</div>
			}>
			<ActivityList
				transactions={transactions}
				start={start.toISOString()}
				end={end.toISOString()}
			/>
		</StackPage>
	);
}

export default function Page({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	return (
		<Suspense fallback={<ActivityFallback />}>
			<ActivityContent searchParams={searchParams} />
		</Suspense>
	);
}
