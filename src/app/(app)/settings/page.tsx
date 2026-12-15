import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import BackButton from '@/components/ui/BackButton';
import { StackPage } from '@/components/pages/StackPage';
import { SquareText } from 'lucide-react';
import { PreferencesForm } from '@/components/more/PreferencesForm';
import { DEFAULT_CURRENCY, DEFAULT_PERIOD_MODE } from '@/constants';
import { SettingsFallback } from '@/app/(app)/settings/SettingsFallback';
import { PushNotificationsCard } from '@/components/more/PushNotificationsCard';

async function SettingsContent() {
	await connection();

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select(
			'id, display_name, email, family_id, created_at, currency, default_period, reminder_time'
		)
		.eq('id', user.id)
		.single();

	if (!profile) {
		return <main className='flex flex-col gap-4 px-4' />;
	}

	return (
		<StackPage
			header={
				<div className='flex items-end justify-between'>
					<BackButton />
					<span className='text-center'>
						<p className='eyebrow'>Предпочтения</p>
						<h1 className='text-[24px] font-bold tracking-[-.04em]'>Настройки</h1>
					</span>
					<div className='w-[44px]'></div>
				</div>
			}>
			<div className='settings-intro w-full gap-2'>
				<div className='settings-icon h-[48px] w-[48px] shrink-0'>
					<SquareText className='size-5' />
				</div>
				<div className='flex flex-col'>
					<h2 className='text-[16px]'>Настройте под себя</h2>
					<p className='text-muted-fg text-[10px] font-normal'>
						Эти настройки применяются только к вашему аккаунту.
					</p>
				</div>
			</div>
			<PushNotificationsCard initialTime={profile.reminder_time ?? '20:00:00'} />
			<PreferencesForm
				initialCurrency={profile.currency ?? DEFAULT_CURRENCY}
				initialPeriod={profile.default_period ?? DEFAULT_PERIOD_MODE}
			/>
		</StackPage>
	);
}

export default async function Settings() {
	return (
		<Suspense fallback={<SettingsFallback />}>
			<SettingsContent />
		</Suspense>
	);
}
