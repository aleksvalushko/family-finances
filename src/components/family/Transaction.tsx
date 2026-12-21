import Button from '@/components/ui/Button';
import { Check, CircleX, Delete } from 'lucide-react';
import { useEffect, useState } from 'react';
import TextField from '@/components/ui/TextField';
import { CATEGORY_TYPE, TRANSACTION_OPTION_TYPE } from '@/types';
import { useCategories, useCategoryActions } from '@/context/CategoriesContext';
import { AddNewCategoryButton } from '@/components/AddNewCategoryButton';
import { CategoryPicker } from '@/components/CategoryPicker';
import { usePreferences } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY } from '@/constants';
import { SubmitButton } from '@/components/ui/SubmitButton';
import { useRouter } from 'next/navigation';
import { useTransactionDrawer } from '@/context/TransactionDrawerContext';
import { deleteCategory, getNoteSuggestions } from '@/app/(app)/actions';
import { AlertDialog } from '@base-ui/react/alert-dialog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/Calendar';
import { ru } from 'date-fns/locale/ru';

type PROPS = {
	createTransaction: (value: TRANSACTION_OPTION_TYPE) => Promise<void>;
	transactionType: TRANSACTION_OPTION_TYPE;
	setAmountAction: (value: number) => void;
	categoryId?: string | null;
	setCategoryIdAction: (value: string) => void;
	note?: string | null;
	setNoteAction?: (value: string) => void;
	createdAt: Date;
	setCreatedAtAction?: (value: Date) => void;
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
	createdAt,
	setCreatedAtAction,
	initialRaw,
}: PROPS) {
	const categories = useCategories().filter((item) => item.type === transactionType);
	const preferences = usePreferences();
	const router = useRouter();
	const { close } = useTransactionDrawer();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;
	const { hideCategory, showCategory } = useCategoryActions();

	const [raw, setRaw] = useState(initialRaw ?? '0');
	const [heldCategory, setHeldCategory] = useState<CATEGORY_TYPE | null>(null);
	const [open, setOpen] = useState(false);
	const [suggestionState, setSuggestionState] = useState<{
		categoryId: string;
		notes: string[];
	} | null>(null);

	const suggestions =
		categoryId && suggestionState?.categoryId === categoryId ? suggestionState.notes : [];

	function withDay(base: Date, day: Date) {
		const next = new Date(base);
		next.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());
		return next;
	}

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

	useEffect(() => {
		if (!categoryId) return;

		let cancelled = false;

		void getNoteSuggestions(categoryId).then((notes) => {
			if (!cancelled) setSuggestionState({ categoryId, notes });
		});

		return () => {
			cancelled = true;
		};
	}, [categoryId]);

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				createTransaction(transactionType);
			}}
			className='bg-drawer-background flex h-full min-h-0 flex-col'>
			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3'>
				<CategoryPicker
					categories={categories}
					selectedId={categoryId}
					onSelectAction={(item) => setCategoryIdAction(item.id)}
					onEditAction={(item) => {
						close();
						router.push(`/categories/new?id=${item.id}`);
					}}
					onDeleteAction={(item) => setHeldCategory(item)}
				/>
				<AlertDialog.Root
					open={heldCategory !== null}
					onOpenChange={(open) => {
						if (!open) setHeldCategory(null);
					}}>
					<AlertDialog.Portal>
						<AlertDialog.Backdrop className='fixed inset-0 z-[70] bg-black/60' />
						<AlertDialog.Popup className='bg-surface-1 border-input-border fixed top-1/2 left-1/2 z-[70] w-[min(320px,calc(100%-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-[16px] border p-4'>
							<AlertDialog.Title className='text-[16px]'>Удалить категорию</AlertDialog.Title>
							<AlertDialog.Description className='text-muted-fg mt-2 text-[13px]'>
								Удалить «{heldCategory?.name}»? Операции останутся.
							</AlertDialog.Description>
							<div className='mt-4 flex gap-2'>
								<Button
									type='button'
									variant='delete'
									onClick={async () => {
										if (!heldCategory) return;

										const id = heldCategory.id;
										setHeldCategory(null);
										if (categoryId === id) setCategoryIdAction('');
										hideCategory(id);

										const result = await deleteCategory(id);
										if (result?.error) showCategory(id);
									}}>
									Удалить
								</Button>
								<AlertDialog.Close render={<Button type='button' variant='ghost' />}>
									Отмена
								</AlertDialog.Close>
							</div>
						</AlertDialog.Popup>
					</AlertDialog.Portal>
				</AlertDialog.Root>
				<AddNewCategoryButton />
				<div className='mt-[14px]'>
					<span className='text-label mb-[5px] block text-[11px] font-bold tracking-[.05em]'>
						Дата транзакции
					</span>
					<Popover open={open} onOpenChange={setOpen}>
						<PopoverTrigger
							type='button'
							className='bg-input input flex h-[51px] w-full items-center rounded-[14px] border px-2 text-left text-[13px]'>
							{format(createdAt, 'd MMMM yyyy', { locale: ru })}
						</PopoverTrigger>
						<PopoverContent
							align='start'
							side='top'
							sideOffset={8}
							className='border-input-border bg-drawer-background w-auto p-2'>
							<Calendar
								mode='single'
								locale={ru}
								weekStartsOn={1}
								selected={createdAt}
								defaultMonth={createdAt}
								showOutsideDays={false}
								onSelect={(day) => {
									if (!day) return;
									setCreatedAtAction?.(withDay(createdAt, day));
									setOpen(false);
								}}
								className='bg-transparent p-0'
							/>
						</PopoverContent>
					</Popover>
				</div>
				<div className='mt-[14px]'>
					<TextField
						label='Заметка'
						placeholder='Для чего это было?'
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
					{suggestions.length > 0 ? (
						<div className='mt-2 flex flex-wrap gap-2'>
							{suggestions.map((item) => {
								const isActive = item === note;

								return (
									<Button
										key={item}
										type='button'
										variant='ghost'
										size='auto'
										className={`bg-surface-2 text-muted-fg h-[34px] w-fit rounded-[10px] px-1 shadow-none ${isActive ? 'text-button border-brand-border bg-button/10 border' : ''}`}
										onClick={() => setNoteAction?.(item)}>
										{item}
									</Button>
								);
							})}
						</div>
					) : null}
				</div>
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
								className='text-foreground bg-surface-1 h-[42px] rounded-[10px] text-[22px]'
								onClick={() => press(key)}>
								{key === 'back' ? <Delete className='size-7' /> : key}
							</Button>
						))}
					</div>
				</div>
			</div>

			<SubmitButton disabled={+raw <= 0} className='mt-3'>
				<>
					Сохранить {transactionType === 'expense' ? 'расход' : 'доход'}{' '}
					<Check className='size-4' />
				</>
			</SubmitButton>
		</form>
	);
}
