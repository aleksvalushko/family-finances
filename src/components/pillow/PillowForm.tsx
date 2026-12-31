'use client';

import { Check, CircleX, Info } from 'lucide-react';
import { useState } from 'react';
import 'react-swipeable-list/dist/styles.css';
import { DateField } from '@/components/DateField';
import TextField from '@/components/ui/TextField';
import { AmountKeypad } from '@/components/AmountKeypad';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { PILLOW_KIND } from '@/types';
import { DEPOSIT } from '@/constants';

export function PillowForm({
	initialRaw,
	createdAt,
	setCreatedAtAction,
	kind,
	note,
	setNoteAction,
	setAmountAction,
	saveAction,
}: {
	initialRaw: string;
	createdAt: Date;
	setCreatedAtAction?: (value: Date) => void;
	kind?: PILLOW_KIND | null;
	note?: string | null;
	setNoteAction?: (value: string) => void;
	setAmountAction: (value: number) => void;
	saveAction: () => void;
}) {
	const [raw, setRaw] = useState(initialRaw ?? '0');

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				saveAction();
			}}
			className='bg-drawer-background flex h-full min-h-0 flex-col gap-2'>
			<DateField label='Дата' createdAt={createdAt} setCreatedAtAction={setCreatedAtAction} />
			<TextField
				label={kind === DEPOSIT ? 'Заметка' : 'Зачем забираем'}
				placeholder='Откуда или зачем'
				name='note'
				value={note ?? ''}
				onChange={(event) => setNoteAction?.(event.target.value)}
				icon={
					note ? (
						<button type='button' aria-label='Очистить' onClick={() => setNoteAction?.('')}>
							<CircleX className='size-5' />
						</button>
					) : null
				}
			/>
			<AmountKeypad raw={raw} setRawAction={setRaw} setAmountAction={setAmountAction} />
			<div className='text-label bg-active-tab flex flex-row items-center gap-2 rounded-lg px-2.5 py-2 text-[0.7rem]'>
				<Info className='size-3' />
				<span className='relative top-0.5'>
					{kind === DEPOSIT
						? 'Сумма уйдёт из месячного баланса'
						: 'Деньги вернутся в месячный баланс'}
				</span>
			</div>
			<SubmitButton disabled={+raw <= 0} className='mt-1 h-13'>
				<>
					Сохранить <Check className='size-4' />
				</>
			</SubmitButton>
		</form>
	);
}
