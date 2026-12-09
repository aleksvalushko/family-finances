'use client';

import Link from 'next/link';
import { ChevronRight, UsersRound } from 'lucide-react';
import TextField from '@/components/ui/TextField';
import { signUpFields } from '@/lib/auth-schema';
import { ScreenHeading } from '@/components/ScreenHeading';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';

type PROPS = {
	error: string | null;
	setStepAction: (value: number) => void;
	email: string;
	setEmailAction: (value: string) => void;
	password: string;
	setPasswordAction: (value: string) => void;
	setErrorAction: (value: string | null) => void;
};

export function ZeroStep({
	error,
	setStepAction,
	email,
	setEmailAction,
	password,
	setPasswordAction,
	setErrorAction,
}: PROPS) {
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
					subtitle='Создайте пространство для своих семейных финансов.'
				/>
			}
			form={
				<form
					className='auth-form'
					onSubmit={(event) => {
						event.preventDefault();
						const result = signUpFields
							.pick({ email: true, password: true })
							.safeParse({ email, password });
						if (!result.success) {
							setErrorAction(result.error.issues[0]?.message ?? 'Проверьте поля');
							return;
						}
						setErrorAction(null);
						setStepAction(1);
					}}>
					<TextField
						label='E-mail'
						name='email'
						type='email'
						placeholder='E-mail'
						value={email}
						onChange={(event) => setEmailAction(event.target.value)}
					/>
					<TextField
						label='Пароль'
						name='password'
						placeholder='Пароль'
						type='password'
						value={password}
						onChange={(event) => setPasswordAction(event.target.value)}
					/>
					{error && <p className='text-danger text-[12px]'>{error}</p>}

					<SubmitButton className='mt-[23px]'>
						<>
							Зарегистрироваться <ChevronRight className='size-4' />
						</>
					</SubmitButton>

					<p className='text-label mt-[20px] text-[11px]'>
						Уже есть аккаунт?{' '}
						<Link href='/login' className='text-button hover:text-button font-bold'>
							Войти
						</Link>
					</p>

					<div>
						<span className='text-label flex items-center gap-x-2 text-[11px]'>
							<UsersRound className='size-4' /> Это создаёт закрытое пространство для вашей семьи.
						</span>
					</div>
				</form>
			}
			pinForm={true}
		/>
	);
}
