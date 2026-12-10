'use client';

import TextField from '@/components/ui/TextField';
import { ScreenHeading } from '@/components/ScreenHeading';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { ChevronRight, Home, UsersRound } from 'lucide-react';
import { AuthPage } from '@/components/pages/AuthPage';
import { SubmitButton } from '@/components/ui/SubmitButton';

type PROPS = {
	action: (formData: FormData) => Promise<void>;
	error?: string | null;
};

export function OnboardingForm({ action, error }: PROPS) {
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
					title='Нужна семья'
					subtitle='Создайте пространство или войдите по коду приглашения.'
				/>
			}
			form={
				<Tabs defaultValue='create' className='w-full'>
					<TabsList className='bg-tabs mb-4 h-[50px] w-full'>
						<TabsTrigger value='create'>Создать</TabsTrigger>
						<TabsTrigger value='join'>У меня есть код</TabsTrigger>
					</TabsList>
					<TabsContent value='create'>
						<div className='create-card tablet:border-0 tablet:bg-none p-4'>
							<form action={action} className='auth-form items-stretch'>
								<div className='w-full'>
									<div className='brand-mark text-button mb-4 rounded-[14px] border-none'>
										<Home className='size-7' />
									</div>
									<span className='m-0 text-[19px]'>Создайте семью</span>
									<p className='text-label mx-0 mt-[5px] mb-[19px] text-[11px]'>
										Выберите имя, которое оба узнаете.
									</p>
								</div>
								<TextField label='Название семьи' name='familyName' placeholder='Ивановы' />
								{error && <p className='text-danger text-sm'>{error}</p>}
								<SubmitButton>
									<>
										Создать семью <ChevronRight className='size-4' />
									</>
								</SubmitButton>
							</form>
						</div>
					</TabsContent>
					<TabsContent value='join'>
						<div className='create-card tablet:border-0 tablet:bg-none p-4'>
							<form action={action} className='auth-form items-stretch'>
								<div className='w-full'>
									<div className='brand-mark text-button mb-4 rounded-[14px] border-none'>
										<UsersRound className='size-7' />
									</div>
									<span className='m-0 text-[19px]'>Присоединитесь к семье</span>
									<p className='text-label mx-0 mt-[5px] mb-[19px] text-[11px]'>
										Попросите у партнёра код-приглашение.
									</p>
								</div>
								<TextField label='Код приглашения' name='code' placeholder='560493' />
								{error && <p className='text-danger text-sm'>{error}</p>}
								<SubmitButton>
									<>
										Войти в семью <ChevronRight className='size-4' />
									</>
								</SubmitButton>
							</form>
						</div>
					</TabsContent>
				</Tabs>
			}
		/>
	);
}
