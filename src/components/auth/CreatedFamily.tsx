'use client';

import Button from '@/components/ui/Button';
import { ScreenHeading } from '@/components/ScreenHeading';
import { Check, ChevronRight, Copy } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { flushSync } from 'react-dom';
import { AuthStepChrome } from '@/components/auth/AuthStepChrome';

type PROPS = {
	finishAction: string | ((formData: FormData) => void | Promise<void>) | undefined;
	familyName?: string | null;
	inviteCode?: string | null;
	resetAction: () => void;
};

export function CreatedFamily({ finishAction, familyName, inviteCode, resetAction }: PROPS) {
	const router = useRouter();

	const [isCopied, setIsCopied] = useState<boolean>(false);

	const copyInviteCode = async (): Promise<void> => {
		if (isCopied) return;
		try {
			if (inviteCode) await navigator.clipboard.writeText(inviteCode);
			setIsCopied(true);
			setTimeout(() => {
				setIsCopied(false);
			}, 2000);
		} catch (err) {
			console.error('Не удалось скопировать текст: ', err);
		}
	};

	const goToFamilyBudget = () => {
		flushSync(() => resetAction());
		router.push('/');
	};

	return (
		<div className='flex h-full w-full flex-col'>
			<div className='mb-10'>
				<AuthStepChrome step={3} />
				<ScreenHeading
					eyebrow='Вы готовы'
					title='Пригласите своего партнёра'
					subtitle='Ваше семейное пространство готово. Поделитесь этим секретным кодом с человеком, с которым вы вместе планируете бюджет.'
				/>
			</div>
			<div className='create-card'>
				<form action={finishAction} className='auth-form'>
					<div className='flex flex-col items-center'>
						<div className='brand-mark text-button mb-4 rounded-[14px] border-none'>
							<Check className='size-7' />
						</div>
						<p className='text-label mx-0 mt-[5px] mb-[19px] text-[11px]'>Пригласите в</p>
						<span className='m-0 text-[19px]'>{familyName}</span>
					</div>
					<div className='border-brand-border bg-button/10 flex h-[66px] w-full flex-row items-center justify-between rounded-[16px] border border-dashed p-[13px]'>
						<span className='text-foreground text-[17px] font-bold tracking-[.1em]'>
							{inviteCode}
						</span>
						<Button
							type='button'
							variant='ghost'
							size='icon'
							aria-label='Скопировать'
							className='text-button border-brand-border bg-button/20 h-[38px] w-[38px] border'
							onClick={copyInviteCode}>
							{isCopied ? <Check className='size-4' /> : <Copy className='size-4' />}
						</Button>
					</div>
					<p className='text-muted-fg mx-0 mb-[19px] text-[11px]'>
						Код можно использовать один раз. Позже вы сможете создать еще один в разделе «Ещё».
					</p>
					<Button type='button' onClick={goToFamilyBudget}>
						Войти в семейный бюджет <ChevronRight className='size-4' />
					</Button>
				</form>
			</div>
		</div>
	);
}
