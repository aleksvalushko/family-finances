import Button from '@/components/ui/Button';
import { Check, Delete, X } from 'lucide-react';
import { useState } from 'react';
import TextField from '@/components/ui/TextField';
import { TRANSACTION_OPTION_TYPE } from '@/types';
import { useCategories } from '@/context/CategoriesContext';
import { AddNewCategoryButton } from '@/components/AddNewCategoryButton';
import { CategoryPicker } from '@/components/CategoryPicker';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';
import { SubmitButton } from '@/components/ui/SubmitButton';

type PROPS = {
	createTransaction: (value: TRANSACTION_OPTION_TYPE) => Promise<void>;
	transactionType: TRANSACTION_OPTION_TYPE;
	setAmountAction: (value: number) => void;
	categoryId?: string | null;
	setCategoryIdAction: (value: string) => void;
	note?: string | null;
	setNoteAction: (value: string) => void;
	initialRaw?: string;
};

const KEYS: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', ',', '0', 'back'];

export function Transaction({
	createTransaction,
	transactionType,
	setAmountAction,
	categoryId,
	setCategoryIdAction,
	note,
	setNoteAction,
	initialRaw,
}: PROPS) {
	const categories = useCategories().filter((item) => item.type === transactionType);
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const [raw, setRaw] = useState(initialRaw ?? '0');

	function press(key: string) {
		if (key === 'back') {
			const next = raw.slice(0, -1);
			const value = next === '' ? '0' : next;
			setRaw(value);
			setAmountAction(Number(value.replace(',', '.')) || 0);
			return;
		}

		if (key === ',') {
			if (raw.includes(',')) return;
			setRaw(`${raw},`);
			return;
		}

		const [whole, fraction = ''] = raw.split(',');
		if (raw.includes(',') ? fraction.length >= 2 : whole.length >= 7) return;

		const next = raw === '0' ? key : raw + key;
		setRaw(next);
		setAmountAction(Number(next.replace(',', '.')) || 0);
	}

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				createTransaction(transactionType);
			}}
			className='bg-drawer-background'>
			<div className='flex w-full flex-col items-center justify-center pt-[16px] pb-[12px]'>
				<p className='eyebrow'>СУММА</p>
				<div className='text-[39px] font-semibold tracking-[.05em]'>
					<span>{raw}</span>
					<span className='text-muted-fg ml-[7px] text-[22px]'>{currency}</span>
				</div>
			</div>
			<CategoryPicker
				categories={categories}
				selectedId={categoryId}
				onSelectAction={(item) => setCategoryIdAction(item.id)}
			/>
			<AddNewCategoryButton />
			<div className='mt-[14px]'>
				<TextField
					label='Заметка'
					placeholder='Для чего это было?'
					name='note'
					value={note ?? ''}
					onChange={(event) => setNoteAction(event.target.value)}
					icon={
						note ? (
							<button type='button' aria-label='Очистить' onClick={() => setNoteAction('')}>
								<X className='size-4' />
							</button>
						) : null
					}
				/>
			</div>
			<div className='my-[11px] grid grid-cols-3 gap-2'>
				{KEYS.map((key) => (
					<Button
						key={key}
						type='button'
						variant='ghost'
						size='auto'
						className='text-foreground h-[38px] rounded-[10px] text-[22px]'
						onClick={() => press(key)}>
						{key === 'back' ? <Delete className='size-7' /> : key}
					</Button>
				))}
			</div>

			<SubmitButton>
				<>
					Сохранить {transactionType === 'expense' ? 'расход' : 'доход'}{' '}
					<Check className='size-4' />
				</>
			</SubmitButton>
		</form>
	);
}
