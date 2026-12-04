import { BUDGET_LIMIT_DRAFT, BUDGET_LIMIT_TYPE } from '@/types';
import { useCategories } from '@/context/CategoriesContext';
import TextField from '@/components/ui/TextField';
import { CategoryIcon } from '@/lib/category-icons';
import { Check } from 'lucide-react';
import Button from '../ui/Button';
import { getRange, PERIOD } from '@/lib/period';
import { EXPENSE } from '@/constants';
import { useState } from 'react';
import { createBudgetLimit, deleteBudgetLimit, updateBudgetLimit } from '@/app/(app)/actions';
import { CURRENCY } from '@/lib/money';
import { LimitCard } from '@/components/budget/LimitCard';

const START_LIMIT = 300;
const MAX_LIMIT_NUMBER = 10000;
const LIMIT_TEMPLATES = [300, 500, 5000, MAX_LIMIT_NUMBER];

export function LimitDrawerForm({
	draft,
	limits,
	period,
	close,
}: {
	draft: BUDGET_LIMIT_DRAFT | null;
	limits: BUDGET_LIMIT_TYPE[];
	period: PERIOD;
	close: () => void;
}) {
	const categories = useCategories().filter((c) => c.type === EXPENSE);

	const [category, setCategory] = useState(
		draft ? (categories.find((c) => c.id === draft.categoryId) ?? null) : categories[0]
	);
	const [limit, setLimit] = useState(draft ? String(draft.amount) : String(START_LIMIT));
	const [limitError, setLimitError] = useState('');

	const existingLimit = category
		? (limits.find((item) => item.categoryId === category.id) ?? null)
		: null;

	function onLimitChange(value: string) {
		// только цифры и одна запятая, до 2 знаков после
		let next = value.replace(/[^\d,]/g, '');

		const comma = next.indexOf(',');
		if (comma !== -1) {
			next = next.slice(0, comma + 1) + next.slice(comma + 1).replace(/,/g, '');
		}

		const [whole = '', fraction = ''] = next.split(',');
		const clipped =
			(whole.slice(0, 7) || '') + (next.includes(',') ? `,${fraction.slice(0, 2)}` : '');

		const asNumber = Number(clipped.replace(',', '.'));
		if (clipped !== '' && !Number.isNaN(asNumber) && asNumber > MAX_LIMIT_NUMBER) {
			setLimitError(`Максимальный лимит: ${MAX_LIMIT_NUMBER}`);
			setLimit(String(MAX_LIMIT_NUMBER));
			return;
		}

		setLimitError('');
		setLimit(clipped === '' ? '' : clipped.replace(/^0+(\d)/, '$1'));
	}

	async function onSave() {
		if (limitError) {
			return;
		}

		const amount = Number(limit.replace(',', '.'));
		if (limitError || !(amount > 0) || !category) return;

		const { start } = getRange(period);
		const month = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-01`;

		if (draft?.limitId) {
			await updateBudgetLimit({ id: draft.limitId, amount });
		} else if (existingLimit) {
			await updateBudgetLimit({ id: existingLimit.id, amount });
		} else {
			await createBudgetLimit({ categoryId: category.id, amount, month });
		}
		close();
	}

	async function onDelete() {
		if (!draft?.limitId) return;
		await deleteBudgetLimit(draft.limitId);
		close();
	}

	return (
		<div>
			<div className='m-[19px_2px_7px] flex items-center justify-between'>
				<span className='text-[9px] font-bold tracking-[.12em] text-[#65758a] uppercase'>
					Категория
				</span>
				<span className='text-[9px] text-[#536277]'>Выберите одну</span>
			</div>
			<div className='grid max-h-150 grid-cols-6 gap-2 overflow-y-auto'>
				{categories.map((item) => {
					const active = item.id === category?.id;
					const establishedLimit = limits.find((elem) => elem?.categoryId === item.id);

					return (
						<Button
							key={item.name}
							type='button'
							onClick={() => {
								setCategory(item);
								setLimitError('');
								const found = limits.find((l) => l.categoryId === item.id);
								setLimit(found ? String(found.amount) : String(MAX_LIMIT_NUMBER));
							}}
							className={`relative flex h-[65px] flex-col bg-transparent p-[2px] shadow-none ${active ? 'text-button' : 'text-[#66768b]'}`}>
							<span
								className={`flex h-[45px] w-[45px] items-center justify-center rounded-[12px] border ${active ? 'border-button bg-button/10' : 'border-input-border'}`}>
								<CategoryIcon name={item.icon} className='size-5' />
							</span>
							{establishedLimit && (
								<Check
									className={`absolute top-1.5 right-2 size-2 rounded-full ${active ? 'text-button bg-[#2dd4bf29]' : 'bg-label text-input'}`}
								/>
							)}
							<span className='text-[8px]'>{item.name}</span>
						</Button>
					);
				})}
			</div>
			<div className='mt-[14px] flex flex-col items-center justify-center text-center'>
				<span className='text-[9px] font-bold tracking-[.15em] text-[#607086] uppercase'>
					Месячный лимит
				</span>
				<div className='flex w-[200px] items-center justify-center'>
					<TextField
						className='w-[130px] border-none bg-transparent text-right text-[37px] font-semibold tracking-[-.05em] text-[#f3f7fa] shadow-none'
						name='limit'
						type='text'
						inputMode='decimal'
						value={limit}
						error={limitError}
						suffix={<span className='text-[21px] text-[#718095]'>{CURRENCY}</span>}
						onChange={(e) => onLimitChange(e.target.value)}
					/>
				</div>
			</div>
			<div className='m-[5px_0_13px] grid grid-cols-4 gap-2 overflow-y-auto'>
				{LIMIT_TEMPLATES.map((limitTemplate) => {
					const isActive = limit === String(limitTemplate);

					return (
						<Button
							key={limitTemplate}
							type='button'
							className={`calendar-month-grid h-[34px] rounded-[10px] shadow-none ${isActive ? 'active' : ''}`}
							onClick={() => {
								setLimit(String(limitTemplate));
								setLimitError('');
							}}>
							<span className='text-[11px] font-bold'>{limitTemplate}</span>
						</Button>
					);
				})}
			</div>
			<LimitCard
				category={category}
				limit={limit}
				spent={existingLimit?.spent ?? 0}
				interactive={false}
			/>
			<Button
				type='button'
				className='mt-[13px]'
				disabled={!!limitError || +limit <= 0}
				onClick={onSave}>
				Сохранить <Check className='size-4' />
			</Button>
			{existingLimit && (
				<Button
					type='button'
					className='mt-[5px] h-fit bg-transparent text-[10px] font-bold text-[#fb7185] shadow-none'
					disabled={!!limitError || +limit <= 0}
					onClick={onDelete}>
					Удалить лимит
				</Button>
			)}
		</div>
	);
}
