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
		.select('family_id')
		.eq('id', user.id)
		.single();

	let income = 0;
	let expense = 0;

	const { start, end } = currentMonth();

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
		<main className='flex min-h-0 flex-1 flex-col overflow-hidden px-4'>
			<header className='shrink-0 pb-4'>
				<FamilyPagesHeader eyebrow='Наш бюджет' title={title} userName={user.user_metadata.name} />
			</header>

			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					<HomeBalanceCard
						income={income}
						expense={expense}
						serverTransactions={latestTransactions}
					/>

					<div className='flex w-full items-end justify-between'>
						<div className='flex flex-col justify-start'>
							<p className='eyebrow items-start'>{month}</p>
							<h1 className='text-[19px] tracking-[-.03em]'>Недавняя активность</h1>
						</div>
						<Link
							href='/activity'
							className='text-button flex w-fit flex-row items-center bg-transparent pb-1 shadow-none'>
							Все <ChevronRight className='size-4' />
						</Link>
					</div>

					<HomeTransactionList serverTransactions={latestTransactions} limit={TRANSACTIONS_LIMIT} />
				</div>
			</div>
		</main>
	);
}

export default function Home() {
	return (
		<Suspense fallback={null}>
			<HomeContent />
		</Suspense>
	);
}
