'use client';

import { CURRENCIES, CURRENCY_CODE, PERIODS } from '@/constants';
import { PERIOD_MODE } from '@/types';
import { SubmitEvent, useState } from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import Button from '@/components/ui/Button';
import { Check } from 'lucide-react';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { updatePreferences } from '@/app/(app)/actions';

export function PreferencesForm({
	initialCurrency,
	initialPeriod,
}: {
	initialCurrency: CURRENCY_CODE;
	initialPeriod: PERIOD_MODE;
}) {
	const [currency, setCurrency] = useState(initialCurrency);
	const [period, setPeriod] = useState(initialPeriod);
	const [error, setError] = useState('');

	const currencySymbol = CURRENCIES.find((curr) => curr.code === currency)?.symbol;

	async function onSubmit(event: SubmitEvent<HTMLFormElement>) {
		event.preventDefault();

		setError('');
		const result = await updatePreferences({ currency, defaultPeriod: period });
		if (result?.error) setError(result.error);
	}

	return (
		<form onSubmit={onSubmit} autoComplete='off'>
			<div className='tablet:grid tablet:grid-cols-2 tablet:gap-4 flex flex-col'>
				<div className='settings-card'>
					<SectionHeading
						eyebrow='Валюта'
						title='Выбранная валюта'
						action={<span className='settings-icon h-[45px] w-[45px]'>{currencySymbol}</span>}
					/>
					<p className='text-muted-fg m-[6px_0_15px] text-[10px]'>
						Во всём приложении суммы будут указываться в этой валюте.
					</p>
					<div className='grid grid-cols-2 gap-2'>
						{CURRENCIES.map((curr) => {
							const active = curr.code === currency;

							return (
								<Button
									key={curr.code}
									variant='ghost'
									className={`settings-button text-muted-fg relative flex w-full items-center justify-start ${
										active ? 'border-button bg-button/10' : 'bg-surface-3'
									}`}
									onClick={() => setCurrency(curr.code)}>
									<span
										className={`flex h-[31px] w-[31px] items-center justify-center rounded-[10px] ${
											active ? 'text-button bg-brand' : 'text-muted-fg bg-surface-2'
										}`}>
										{curr.symbol}
									</span>
									<div className='flex flex-col items-start'>
										<span
											className={`text-[12px] font-bold ${active ? 'text-button' : 'text-muted-fg'}`}>
											{curr.code}
										</span>
										<span className='text-[9px] font-normal'>{curr.label}</span>
									</div>

									{active ? <Check className='text-button absolute right-2 size-4' /> : ''}
								</Button>
							);
						})}
					</div>
				</div>
				<div className='settings-card'>
					<SectionHeading eyebrow='Период' title='Вид по умолчанию' />
					<p className='text-muted-fg m-[6px_0_15px] text-[10px]'>
						Выберите, как по умолчанию будут открываться разделы «Активность», «Бюджеты» и
						«Аналитика».
					</p>
					<div className='flex flex-col gap-2'>
						{PERIODS.map((per, index) => {
							const active = per.code === period;

							return (
								<Button
									key={`${per}_${index}`}
									variant='ghost'
									className={`settings-button text-muted-fg relative flex w-full items-center justify-start ${
										active ? 'border-button bg-button/10' : 'bg-surface-3'
									}`}
									onClick={() => setPeriod(per.code)}>
									<div className='flex flex-col items-start'>
										<span
											className={`text-[12px] font-bold ${active ? 'text-button' : 'text-muted-fg'}`}>
											{per.label}
										</span>
										<span className='text-[9px] font-normal'>{per.description}</span>
									</div>

									{active ? <Check className='text-button absolute right-2 size-4' /> : ''}
								</Button>
							);
						})}
					</div>
				</div>
			</div>

			<div className='tablet:justify-end flex justify-center'>
				{error && <p className='text-danger mt-4 text-sm'>{error}</p>}
				<SubmitButton className='tablet:w-[50%] mt-[23px]'>
					<>
						Сохранить изменения <Check className='size-4' />
					</>
				</SubmitButton>
			</div>
		</form>
	);
}
