import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { StackPage } from '@/components/pages/StackPage';
import { PillowFallback } from '@/app/(app)/pillow/PillowFallback';
import { getPillowHistory } from '@/app/(app)/actions';
import BackButton from '@/components/ui/BackButton';
import { PillowHistoryList } from '@/components/pillow/PillowHistoryList';
import { PillowCard } from '@/components/pillow/PillowCard';
import { getPillowTotalAmount } from '@/lib/pillow';
import { PillowDrawer } from '@/components/pillow/PillowDrawer';

async function PillowContent() {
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

	if (!profile?.family_id) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	const rows = await getPillowHistory();
	const total = getPillowTotalAmount(rows);

	return (
		<StackPage
			header={
				<div className='flex flex-row gap-4'>
					<BackButton className='shrink-0' />
					<FamilyPagesHeader title='Подушка (НЗ)' userName={profile?.display_name ?? ''} />
				</div>
			}>
			<PillowCard total={total} />
			<PillowHistoryList rows={rows} />
			<PillowDrawer />
		</StackPage>
	);
}

export default function Page() {
	return (
		<Suspense fallback={<PillowFallback />}>
			<PillowContent />
		</Suspense>
	);
}
