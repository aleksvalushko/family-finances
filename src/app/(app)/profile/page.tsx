import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { getShortName } from '@/lib/shortName';
import BackButton from '@/components/ui/BackButton';
import { StackPage } from '@/components/pages/StackPage';
import { SectionHeading } from '@/components/SectionHeading';
import { ProfileForm } from '@/components/more/ProfileForm';
import { CategoryIcon } from '@/lib/category-icons';
import { Check } from 'lucide-react';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { updateProfile } from '@/app/(app)/actions';
import { ProfileFallback } from '@/app/(app)/profile/ProfileFallback';

async function ProfileContent() {
	await connection();

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('id, display_name, email, family_id, created_at')
		.eq('id', user.id)
		.single();

	if (!profile) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	const { data: family } = await supabase
		.from('families')
		.select('name, invite_code, created_by')
		.eq('id', profile.family_id)
		.single();

	const isOwner = family?.created_by === user.id;

	const memberSinceGenitive = new Intl.DateTimeFormat('ru-RU', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	})
		.formatToParts(new Date(user.created_at))
		.filter((p) => p.type === 'month' || p.type === 'year')
		.map((p) => p.value)
		.join(' ');

	async function updateProfileAction(formData: FormData) {
		'use server';

		const name = String(formData.get('name') ?? '');
		const email = String(formData.get('email') ?? '');
		const familyName = String(formData.get('familyName') ?? '').trim();
		if (!profile) return;

		await updateProfile({
			displayName: name,
			email,
			id: profile.id,
			familyId: profile.family_id,
			familyName: isOwner ? familyName : undefined,
		});
	}

	return (
		<StackPage
			header={
				<div className='flex items-end justify-between'>
					<BackButton />
					<span className='text-center'>
						<p className='eyebrow'>Ваш аккаунт</p>
						<h1 className='text-[24px] font-bold tracking-[-.04em]'>Профиль</h1>
					</span>
					<div className='w-[44px]'></div>
				</div>
			}>
			<form action={updateProfileAction} autoComplete='off'>
				<div className='tablet:grid tablet:grid-cols-[minmax(240px,35fr)_65fr] tablet:items-start flex flex-col gap-6'>
					<div className='profile-card'>
						<div className='profile-avatar'>
							{profile?.display_name ? getShortName(profile?.display_name) : '?'}
							<span className='profile-avatar-dot'></span>
						</div>
						<h2 className='m-[14px_0_2px] text-[20px] tracking-[-.03em]'>
							{profile?.display_name}
						</h2>
						<p className='text-muted-fg text-[11px] font-normal'>{profile?.email}</p>
						<span className='profile-role'>{isOwner ? 'Администратор' : 'Участник'}</span>
					</div>
					<div>
						<SectionHeading eyebrow='Личные данные' title='Как вы выглядите' />
						<ProfileForm
							key={`${profile.display_name}_${profile.email}`}
							initialEmail={profile.email ?? ''}
							initialName={profile.display_name ?? ''}
							familyName={family?.name ?? ''}
							isOwner={isOwner}
						/>
					</div>
				</div>

				<div className='mt-[23px]'>
					<SectionHeading eyebrow='Семья' title='Семейный доступ' />
				</div>
				<div className='profile-form flex flex-row items-center justify-between gap-2 p-[12px_14px]'>
					<div className='flex flex-row items-center gap-2'>
						<span className='text-button bg-button/10 flex h-[45px] w-[45px] items-center justify-center rounded-[12px]'>
							<CategoryIcon name={'Home'} className='size-5' />
						</span>
						<div className='flex flex-col justify-center'>
							<span className='text-[13px]'>{family?.name}</span>
							<span className='text-muted-fg text-[11px]'>Участник с {memberSinceGenitive}</span>
						</div>
					</div>
					<span className='text-muted-fg text-[11px]'>{isOwner ? 'Владелец' : 'Член семьи'}</span>
				</div>

				<div className='tablet:justify-end flex justify-center'>
					<div className='tablet:w-[50%] mt-[23px] w-full'>
						<SubmitButton className='mt-[23px]'>
							<>
								Сохранить изменения <Check className='size-4' />
							</>
						</SubmitButton>
						<p className='text-muted-fg mt-[11px] text-center text-[10px]'>
							Только ваш партнёр может видеть ваше имя.
						</p>
					</div>
				</div>
			</form>
		</StackPage>
	);
}

export default async function Profile() {
	return (
		<Suspense fallback={<ProfileFallback />}>
			<ProfileContent />
		</Suspense>
	);
}
