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

	const { start, end } = currentMonth();

	let carryOver = 0;

	if (profile?.family_id) {
		const { data: rows } = await supabase
			.from('transactions')
			.select('amount, type')
			.eq('family_id', profile.family_id)
			.gte('created_at', start.toISOString())
			.lt('created_at', end.toISOString());

		for (const row of rows ?? []) {
			const amount = Number(row.amount);
			if (row.type === 'income') income += amount;
			else expense += amount;
		}

		const { data: prior } = await supabase
			.from('transactions')
			.select('amount, type')
			.eq('family_id', profile.family_id)
			.lt('created_at', start.toISOString());

		for (const row of prior ?? []) {
			const amount = Number(row.amount);
			carryOver += row.type === 'income' ? amount : -amount;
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
				<HomeBalanceCard
					carryOver={carryOver}
					income={income}
					expense={expense}
					serverTransactions={latestTransactions}
				/>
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
