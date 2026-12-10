import Link from 'next/link';
import TextField from '@/components/ui/TextField';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { Suspense } from 'react';
import { ScreenHeading } from '@/components/ScreenHeading';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';

export default function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
	async function signIn(formData: FormData) {
		'use server';

		const supabase = await createClient();
		const email = String(formData.get('email') ?? '');
		const password = String(formData.get('password') ?? '');
		const { data, error } = await supabase.auth.signInWithPassword({ email, password });
		if (error) {
			redirect(`/login?error=${encodeURIComponent(error.message)}`);
		}
		if (!data.session) {
			redirect('/login');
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
					eyebrow='ПРИВАТНО. СОВМЕСТНО. ПРОСТО.'
					title={
						<>
							Семейный
							<br />
							Бюджет
						</>
					}
					subtitle='С возвращением в ваше общее семейное пространство.'
				/>
			}
			form={
				<form action={signIn} autoComplete='off' className='auth-form'>
					<TextField label='E-mail' name='email' placeholder='E-mail' />

					<TextField label='Пароль' name='password' placeholder='Пароль' type='password' />

					<Suspense fallback={null}>
						<AuthError searchParams={searchParams} />
					</Suspense>

					<Link href='/forgot-password' className='text-button text-[11px] font-bold'>
						Забыли пароль?
					</Link>

					<SubmitButton className='mt-[23px]'>
						<>
							Войти <ChevronRight className='size-4' />
						</>
					</SubmitButton>

					<p className='text-label mt-[20px] text-[11px]'>
						Нет аккаунта?{' '}
						<Link href='/register' className='text-button hover:text-button font-bold'>
							Зарегистрироваться
						</Link>
					</p>
				</form>
			}
			pinForm={true}
		/>
	);
}

async function AuthError({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
	const { error } = await searchParams;
	if (!error) return null;
	return <p className='text-danger text-sm'>{error}</p>;
}
