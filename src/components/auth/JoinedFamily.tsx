'use client';

import Button from '@/components/ui/Button';
import { ScreenHeading } from '@/components/ScreenHeading';
import { Check, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { flushSync } from 'react-dom';
import { AuthStepChrome } from '@/components/auth/AuthStepChrome';
import { AuthPage } from '@/components/pages/AuthPage';

type PROPS = {
	familyName?: string | null;
	resetAction: () => void;
};

export function JoinedFamily({ familyName, resetAction }: PROPS) {
	const router = useRouter();

	const goToFamilyBudget = () => {
		flushSync(() => resetAction());
		router.push('/');
	};

	return (
		<AuthPage
			header={
				<div className='tablet:w-[350px]'>
					<AuthStepChrome step={3} />
				</div>
			}
			appDescription={
				<ScreenHeading
					eyebrow='Готово'
					title='Вы в семье'
					subtitle={`Вы присоединились к «${familyName}». Можно вести общий бюджет.`}
				/>
			}
			form={
				<div className='create-card tablet:border-0 flex w-full flex-col items-center justify-center p-4'>
					<div className='text-button flex flex-row items-center gap-3'>
						<div className='brand-mark mb-4 rounded-[14px] border-none'>
							<Check className='size-7' />
						</div>
						<span>Готово</span>
					</div>
					<Button type='button' onClick={goToFamilyBudget}>
						Войти в семейный бюджет <ChevronRight className='size-4' />
					</Button>
				</div>
			}
		/>
	);
}
