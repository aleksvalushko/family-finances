import { BUDGET_LIMIT_DRAFT, BUDGET_LIMIT_TYPE } from '@/types';
import { useCategories } from '@/context/CategoriesContext';
import TextField from '@/components/ui/TextField';
import { Check } from 'lucide-react';
import Button from '../ui/Button';
import { getRange, PERIOD } from '@/lib/period';
import { DEFAULT_CURRENCY, EXPENSE } from '@/constants';
import { useState } from 'react';
import { createBudgetLimit, deleteBudgetLimit, updateBudgetLimit } from '@/app/(app)/actions';
import { LimitCard } from '@/components/budget/LimitCard';
import { CategoryPicker } from '@/components/CategoryPicker';
import { usePreferences } from '@/context/PreferencesContext';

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
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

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

		const result = draft?.limitId
			? await updateBudgetLimit({ id: draft.limitId, amount })
			: existingLimit
				? await updateBudgetLimit({ id: existingLimit.id, amount })
				: await createBudgetLimit({ categoryId: category.id, amount, month });

		if (result?.error) {
			setLimitError(result.error);
			return;
		}

		close();
	}

	async function onDelete() {
		const id = draft?.limitId ?? existingLimit?.id;
		if (!id) return;

		const result = await deleteBudgetLimit(id);

		if (result?.error) {
			setLimitError(result.error);
			return;
		}

		close();
	}

	return (
		<div>
			<div className='m-[19px_2px_7px] flex items-center justify-between'>
				<span className='text-muted-fg text-[9px] font-bold tracking-[.12em] uppercase'>
					Категория
				</span>
				<span className='text-muted-fg text-[9px]'>Выберите одну</span>
			</div>
			<CategoryPicker
				categories={categories}
				selectedId={category?.id}
				markedIds={limits.map((l) => l.categoryId)}
				className='max-h-150 overflow-y-auto'
				onSelectAction={(item) => {
					setCategory(item);
					setLimitError('');
					const found = limits.find((l) => l.categoryId === item.id);
					setLimit(found ? String(found.amount) : String(MAX_LIMIT_NUMBER));
				}}
			/>
			<div className='mt-[14px] flex flex-col items-center justify-center text-center'>
				<span className='text-muted-fg text-[9px] font-bold tracking-[.15em] uppercase'>
					Месячный лимит
				</span>
				<div className='flex w-[200px] items-center justify-center'>
					<TextField
						className='text-foreground w-[130px] border-none bg-transparent text-right text-[37px] font-semibold tracking-[-.05em] shadow-none'
						name='limit'
						type='text'
						inputMode='decimal'
						value={limit}
						error={limitError}
						suffix={<span className='text-muted-fg text-[21px]'>{currency}</span>}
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
					className='text-danger mt-[5px] h-fit bg-transparent text-[10px] font-bold shadow-none'
					disabled={!!limitError || +limit <= 0}
					onClick={onDelete}>
					Удалить лимит
				</Button>
			)}
		</div>
	);
}
