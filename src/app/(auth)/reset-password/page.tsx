import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronRight } from 'lucide-react';
import TextField from '@/components/ui/TextField';
import { ScreenHeading } from '@/components/ScreenHeading';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { createClient } from '@/lib/supabase/server';

export default function ResetPasswordPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	async function updatePassword(formData: FormData) {
		'use server';

		const password = String(formData.get('password') ?? '');
		const confirm = String(formData.get('confirm') ?? '');

		if (password.length < 6) {
			redirect(
				'/reset-password?error=' + encodeURIComponent('Пароль должен быть не короче 6 символов')
			);
		}
		if (password !== confirm) {
			redirect('/reset-password?error=' + encodeURIComponent('Пароли не совпадают'));
		}

		const supabase = await createClient();
		const { error } = await supabase.auth.updateUser({ password });

		if (error) {
			redirect('/reset-password?error=' + encodeURIComponent(error.message));
		}

		redirect('/');
	}

	return (
		<AuthPage
			header={
				<div className='flex w-full justify-start'>
					<div className='brand-mark mb-[30px]'>
						<span>F</span>
					</div>
				</div>
			}
			appDescription={
				<ScreenHeading
					title='Придумайте пароль'
					subtitle='После сохранения вы попадёте в бюджет.'
				/>
			}
			form={
				<form action={updatePassword} className='auth-form'>
					<TextField
						label='Новый пароль'
						name='password'
						type='password'
						placeholder='Новый пароль'
					/>
					<TextField
						label='Ещё раз'
						name='confirm'
						type='password'
						placeholder='Повторите пароль'
					/>
					<Suspense fallback={null}>
						<ResetError searchParams={searchParams} />
					</Suspense>
					<SubmitButton className='mt-[23px]'>
						<>
							Сохранить <ChevronRight className='size-4' />
						</>
					</SubmitButton>
				</form>
			}
			pinForm={true}
		/>
	);
}

async function ResetError({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
	const { error } = await searchParams;
	if (!error) return null;
	return <p className='text-danger text-sm'>{error}</p>;
}
