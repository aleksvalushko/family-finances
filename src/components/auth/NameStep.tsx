'use client';

import { Check, ChevronRight, CircleX, UsersRound } from 'lucide-react';
import TextField from '@/components/ui/TextField';
import { ScreenHeading } from '@/components/ScreenHeading';
import { signUpFields } from '@/lib/auth-schema';
import { AuthStepChrome } from '@/components/auth/AuthStepChrome';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';
import BackButton from '@/components/ui/BackButton';

type PROPS = {
	setStepAction: (value: number) => void;
	email?: string;
	name: string;
	error?: string | null;
	setNameAction: (value: string) => void;
	setErrorAction: (value: string | null) => void;
};

export function NameStep({
	setStepAction,
	email,
	name,
	error,
	setNameAction,
	setErrorAction,
}: PROPS) {
	return (
		<AuthPage
			header={
				<div className='flex items-start gap-3'>
					<BackButton
						onClick={() => {
							setErrorAction(null);
							setStepAction(0);
						}}
					/>
					<div className='tablet:w-[350px]'>
						<AuthStepChrome step={1} />
					</div>
				</div>
			}
			appDescription={
				<ScreenHeading
					eyebrow='ВАШ ПРОФИЛЬ'
					title='Каким вас должен видеть ваш партнёр?'
					subtitle='Ваш профиль виден только в рамках вашего закрытого семейного пространства. Вы сможете изменить его позже.'
				/>
			}
			form={
				<form
					className='auth-form'
					onSubmit={(event) => {
						event.preventDefault();
						const result = signUpFields.pick({ name: true }).safeParse({ name });
						if (!result.success) {
							setErrorAction(result.error.issues[0]?.message ?? 'Проверьте поля');
							return;
						}
						setErrorAction(null);
						setStepAction(2);
					}}>
					<div className='relative w-fit'>
						<div className='brand-mark m-0 h-[70px] w-[70px] rounded-[23px]'>
							<span>{name ? name[0].toUpperCase() : '?'}</span>
						</div>
						<span className='bg-button ring-background absolute -right-1 -bottom-1 flex size-[28px] items-center justify-center rounded-[10px] text-black ring-4'>
							<UsersRound className='size-4.5' />
						</span>
					</div>
					<TextField
						label='Имя'
						name='name'
						value={name}
						onChange={(event) => setNameAction(event.target.value)}
						icon={
							name ? (
								<button type='button' aria-label='Очистить' onClick={() => setNameAction('')}>
									<CircleX className='size-5' />
								</button>
							) : null
						}
					/>
					<TextField
						label='E-mail'
						name='email'
						placeholder='E-mail'
						value={email}
						disabled={true}
						icon={
							email ? (
								<button
									type='button'
									aria-label='Очистить'
									className='text-button'
									onClick={() => setNameAction('')}>
									<Check className='size-4' />
								</button>
							) : null
						}
					/>
					{error && <p className='text-danger text-sm'>{error}</p>}

					<SubmitButton>
						<>
							Дальше <ChevronRight className='size-4' />
						</>
					</SubmitButton>

					<div className='flex justify-center'>
						<span className='text-label flex items-center gap-x-2 text-[11px]'>
							<UsersRound className='size-4' /> Этот профиль могут видеть только члены семьи.
						</span>
					</div>
				</form>
			}
			pinForm={true}
		/>
	);
}
