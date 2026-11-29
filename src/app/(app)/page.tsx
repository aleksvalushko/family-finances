import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import Button from '@/components/ui/Button';
import { ChevronRight } from 'lucide-react';
import { getTransactions } from '@/app/(app)/actions';
import { HomeTransactionList } from '@/components/family/HomeTransactionList';
import { HomeBalanceCard } from '@/components/family/HomeBalanceCard';

async function HomeContent() {
	await connection();

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const now = new Date();
	const start = new Date(now.getFullYear(), now.getMonth(), 1);
	const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	let income = 0;
	let expense = 0;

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
		.formatToParts(now)
		.filter((part) => part.type === 'month' || part.type === 'year')
		.map((part) => part.value)
		.join(' ');

	const month = monthTitle.split(' ')[0];
	const title = monthTitle.charAt(0).toUpperCase() + monthTitle.slice(1);

	const latestTransactions = await getTransactions(5);

	return (
		<main className='flex flex-col items-center justify-start gap-4 px-4'>
			<FamilyPagesHeader eyebrow='Наш бюджет' title={title} userName={user.user_metadata.name} />
			<HomeBalanceCard income={income} expense={expense} serverTransactions={latestTransactions} />
			<div className='flex w-full items-center justify-between'>
				<div className='flex flex-col justify-start'>
					<p className='eyebrow items-start'>{month}</p>
					<h1 className='text-[19px] tracking-[-.03em]'>Недавняя активность</h1>
				</div>
				<Button type='button' className='text-button w-fit bg-transparent shadow-none'>
					Все <ChevronRight className='size-4' />
				</Button>
			</div>
			<HomeTransactionList serverTransactions={latestTransactions} />
		</main>
	);
}

export default function Home() {
	return (
		<Suspense fallback={'Загрузка...'}>
			<HomeContent />
		</Suspense>
	);
}
