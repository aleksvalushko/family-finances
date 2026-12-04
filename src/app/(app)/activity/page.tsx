import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { getRange, parsePeriod, periodHref } from '@/lib/period';
import { groupTransaction } from '@/lib/group-transactions';
import { mapTransactions } from '@/lib/transactions';
import { ActivityList } from '@/components/activity/ActivityList';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { PeriodHeader } from '@/components/activity/PeriodHeader';
import { ActivityFallback } from '@/app/(app)/activity/ActivityFallback';
import { ACTIVITY } from '@/constants';

async function ActivityContent({
	searchParams,
}: {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
	await connection();

	const raw = await searchParams;
	const period = parsePeriod(raw);

	const rawPeriod = Array.isArray(raw.period) ? raw.period[0] : raw.period;
	const rawDate = Array.isArray(raw.date) ? raw.date[0] : raw.date;
	if (rawPeriod !== period.mode || rawDate !== period.date) {
		redirect(periodHref(period, ACTIVITY));
	}

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	const { start, end } = getRange(period);

	const { data: rows } = await supabase
		.from('transactions')
		.select('id, amount, type, note, created_at, categories(name, icon), category_id')
		.eq('family_id', profile.family_id)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString())
		.order('created_at', { ascending: false });

	const transactions = mapTransactions(rows ?? []);
	const grouped = groupTransaction(transactions);

	return (
		<main className='flex min-h-0 flex-1 flex-col overflow-hidden px-4'>
			<header className='flex shrink-0 flex-col gap-4 pb-4'>
				<FamilyPagesHeader
					eyebrow='Все транзакции'
					title='Активность'
					userName={user.user_metadata.name}
				/>
				<PeriodHeader period={period} tab={ACTIVITY} />
			</header>
			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					<ActivityList transactions={grouped} />
				</div>
			</div>
		</main>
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
