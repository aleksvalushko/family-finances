'use client';

import Button from '@/components/ui/Button';
import { Delete } from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY, KEYS } from '@/constants';
import { pressAmountKey } from '@/lib/utils';

export function AmountKeypad({
	raw,
	setRawAction,
	setAmountAction,
}: {
	raw: string;
	setRawAction: (value: string) => void;
	setAmountAction: (value: number) => void;
}) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	return (
		<div className='bg-active-tab mt-[14px] rounded-[18px] px-2 pt-3 pb-2'>
			<div className='flex w-full flex-col items-center justify-center pb-[10px]'>
				<p className='eyebrow'>СУММА</p>
				<div className='text-[39px] font-semibold tracking-[.05em]'>
					<span>{raw}</span>
					<span className='text-muted-fg ml-[7px] text-[22px]'>{currency}</span>
				</div>
			</div>

			<div className='grid grid-cols-3 gap-2'>
				{KEYS.map((key) => (
					<Button
						key={key}
						type='button'
						variant='ghost'
						size='auto'
						className='text-foreground bg-surface-1 h-[52px] rounded-[10px] text-[22px]'
						onClick={() =>
							pressAmountKey({
								key,
								raw,
								setRaw: setRawAction,
								setAmount: setAmountAction,
							})
						}>
						{key === 'back' ? <Delete className='size-7' /> : key}
					</Button>
				))}
			</div>
		</div>
	);
}
