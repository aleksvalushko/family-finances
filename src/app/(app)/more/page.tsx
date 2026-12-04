import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import Button from '@/components/ui/Button';
import { ChevronLeft } from 'lucide-react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { getFamilyInfo } from '@/app/(app)/actions';
import { getShortName } from '@/lib/shortName';
import { pluralLabel } from '@/lib/plural';

async function signOut() {
	'use server';

	const supabase = await createClient();

	await supabase.auth.signOut();

	redirect('/login');
}

async function MoreContent() {
	await connection();

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const familyInfo = await getFamilyInfo();

	return (
		<main className='flex flex-col items-center justify-start gap-4 px-4'>
			<FamilyPagesHeader eyebrow='Семья и аккаунт' title='Еще' userName={user.user_metadata.name} />
			<div className='family-card'>
				<div className='family-avatar'>
					{familyInfo?.family?.name ? getShortName(familyInfo?.family?.name) : '?'}
				</div>
				<div>
					<span className='text-[9px] tracking-[.14em] text-[#63758a] uppercase'>
						Семейное пространство
					</span>
					<h2 className='m-[3px_0_2px] text-[17px]'>{familyInfo?.family?.name}</h2>
					<div className='text-[11px] text-[#7d8b9d]'>
						<span>
							{pluralLabel(familyInfo?.members?.length ?? 1, [
								'член семьи',
								'члена семьи',
								'членов семьи',
							])}
						</span>
						<span className='mx-2'>•</span>
						<span>Личный</span>
					</div>
				</div>
			</div>
			<div className='m-[23px_2px_13px] w-full'>
				<p className='eyebrow items-start'>Члены семьи</p>
				<h3 className='text-[19px] tracking-[-.03em]'>Ваш семейный бюджет</h3>
			</div>
			<div className='members-card'>
				{familyInfo?.members?.map((item) => {
					return <div key={item.id}>{item.display_name}</div>;
				})}
			</div>
			<form action={signOut}>
				<Button type='submit' className='w-fit'>
					<ChevronLeft className='size-4' /> Выйти
				</Button>
			</form>
		</main>
	);
}

export default function More() {
	return (
		<Suspense fallback={null}>
			<MoreContent />
		</Suspense>
	);
}
