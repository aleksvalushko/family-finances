import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { ChevronRight } from 'lucide-react';
import TextField from '@/components/ui/TextField';
import { ScreenHeading } from '@/components/ScreenHeading';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { createClient } from '@/lib/supabase/server';

export default function ForgotPasswordPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string; sent?: string }>;
}) {
	async function sendReset(formData: FormData) {
		'use server';

		const email = String(formData.get('email') ?? '').trim();
		if (!email) {
			redirect('/forgot-password?error=' + encodeURIComponent('Введите почту'));
		}

		const origin = (await headers()).get('origin');
		if (!origin) {
			redirect('/forgot-password?error=' + encodeURIComponent('Не удалось определить адрес сайта'));
		}

		const supabase = await createClient();
		const { error } = await supabase.auth.resetPasswordForEmail(email, {
			redirectTo: `${origin}/auth/callback?next=/reset-password`,
		});

		if (error) {
			redirect('/forgot-password?error=' + encodeURIComponent(error.message));
		}

		redirect('/forgot-password?sent=1');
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
					title='Новый пароль'
					subtitle='На почту придёт ссылка. Откройте её в этом же браузере.'
				/>
			}
			form={
				<form action={sendReset} className='auth-form'>
					<TextField label='E-mail' name='email' placeholder='E-mail' />
					<Suspense fallback={null}>
						<ForgotMessage searchParams={searchParams} />
					</Suspense>
					<SubmitButton className='mt-[23px]'>
						<>
							Отправить ссылку <ChevronRight className='size-4' />
						</>
					</SubmitButton>
					<p className='text-label mt-[20px] text-[11px]'>
						<Link href='/login' className='text-button font-bold'>
							Вернуться ко входу
						</Link>
					</p>
				</form>
			}
			pinForm={true}
		/>
	);
}

async function ForgotMessage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string; sent?: string }>;
}) {
	const { error, sent } = await searchParams;
	if (error) return <p className='text-danger text-sm'>{error}</p>;
	if (sent) return <p className='text-button text-sm'>Письмо отправлено.</p>;
	return null;
}
