import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { ChevronRight } from 'lucide-react';
import { getTransactions } from '@/app/(app)/actions';
import { HomeTransactionList } from '@/components/family/HomeTransactionList';
import { HomeBalanceCard } from '@/components/family/HomeBalanceCard';
import { currentMonth } from '@/lib/period';
import Link from 'next/link';
import { SplitPage } from '@/components/pages/SplitPage';
import { SectionHeading } from '@/components/SectionHeading';
import { HomeFallback } from '@/app/(app)/HomeFallback';
import { MONTH_TRANSACTION_TYPE, TRANSACTION_OPTION_TYPE } from '@/types';
import { HomePeopleSpend } from '@/components/family/HomePeopleSpend';
import { INCOME } from '@/constants';

const TRANSACTIONS_LIMIT = 5;

async function HomeContent() {
	await connection();

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id, display_name')
		.eq('id', user.id)
		.single();

	let income = 0;
	let expense = 0;
	let carryOver = 0;
	let monthTransactions: MONTH_TRANSACTION_TYPE[] = [];

	const { start, end } = currentMonth();

	if (profile?.family_id) {
		const { data: rows } = await supabase
			.from('transactions')
			.select('id, user_id, amount, type, created_at')
			.eq('family_id', profile.family_id)
			.gte('created_at', start.toISOString())
			.lt('created_at', end.toISOString());

		for (const row of rows ?? []) {
			const amount = Number(row.amount);
			if (row.type === INCOME) income += amount;
			else expense += amount;
		}

		monthTransactions = (rows ?? []).map((row) => ({
			id: row.id,
			userId: row.user_id,
			amount: Number(row.amount),
			type: row.type as TRANSACTION_OPTION_TYPE,
			createdAt: row.created_at,
		}));

		const { data: prior } = await supabase
			.from('transactions')
			.select('amount, type')
			.eq('family_id', profile.family_id)
			.lt('created_at', start.toISOString());

		for (const row of prior ?? []) {
			const amount = Number(row.amount);
			carryOver += row.type === INCOME ? amount : -amount;
		}
	}

	const monthTitle = new Intl.DateTimeFormat('ru-RU', {
		month: 'long',
		year: 'numeric',
	})
		.formatToParts(new Date())
		.filter((part) => part.type === 'month' || part.type === 'year')
		.map((part) => part.value)
		.join(' ');

	const month = monthTitle.split(' ')[0];
	const title = monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1);

	const latestTransactions = await getTransactions(TRANSACTIONS_LIMIT);

	return (
		<SplitPage
			header={
				<FamilyPagesHeader
					eyebrow='Наш бюджет'
					title={title}
					userName={profile?.display_name ?? ''}
				/>
			}
			left={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<HomeBalanceCard
						carryOver={carryOver}
						income={income}
						expense={expense}
						serverTransactions={latestTransactions}
					/>
					<HomePeopleSpend monthTransactions={monthTransactions} />
				</div>
			}
			right={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<SectionHeading
						eyebrow={month}
						title='Недавняя активность'
						action={
							<Link
								href='/activity'
								className='text-button flex w-fit flex-row items-center pb-1 text-[13px]'>
								Все <ChevronRight className='size-4' />
							</Link>
						}
					/>
					<HomeTransactionList serverTransactions={latestTransactions} limit={TRANSACTIONS_LIMIT} />
				</div>
			}
		/>
	);
}

export default function Home() {
	return (
		<Suspense fallback={<HomeFallback />}>
			<HomeContent />
		</Suspense>
	);
}
