'use client';

import Button from '@/components/ui/Button';
import { Check, ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import TextField from '@/components/ui/TextField';
import { useState } from 'react';
import { CategoryIcon, CategoryIconName, categoryIcons } from '@/lib/category-icons';
import { createCategory } from '../../actions';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { EXPENSE, INCOME } from '@/constants';
import { TRANSACTION_OPTION_TYPE } from '@/types';

const MAX_CHARACTERS = 20;

export default function NewCategory() {
	const router = useRouter();
	const [categoryName, setCategoryName] = useState('');
	const [error, setError] = useState('');
	const [selectedIcon, setSelectedIcon] = useState<CategoryIconName>('Groceries');
	const [categoryType, setCategoryType] = useState<TRANSACTION_OPTION_TYPE>(EXPENSE);

	return (
		<form
			onSubmit={async (event) => {
				event.preventDefault();
				const response = await createCategory({
					name: categoryName,
					icon: selectedIcon,
					type: categoryType,
				});
				if (response) router.back();
			}}
			className='flex min-h-0 flex-1 flex-col overflow-hidden px-4'>
			<div className='flex min-h-0 flex-1 flex-col'>
				<header className='flex shrink-0 flex-row items-end justify-between'>
					<Button
						type='button'
						aria-label='Назад'
						onClick={() => router.back()}
						className='border-input-border h-11 w-11 rounded-full border bg-[#132131] p-0 text-[#8291a4] shadow-none'>
						<ChevronLeft />
					</Button>
					<h1 className='tracling-[-.04em] text-[24px] font-bold text-white'>Новая категория</h1>
					<div className='h-[44px] w-[44px]'></div>
				</header>
				<div className='category-preview-card shrink-0'>
					<div className='eyebrow w-full text-left'>Предпросмотр</div>
					<div className='category-preview-icon'>
						<CategoryIcon name={selectedIcon} className='text-button size-8' />
					</div>
					<h2 className='mt-[13px] mb-[2px] tracking-[-.03em] text-[1ppx]'>
						{categoryName || 'Название категории'}
					</h2>
					<p className='m-0 text-[10px] text-[#718095]'>Категория вашего семейного бюджета</p>
				</div>
				<div className='mt-[14px] shrink-0'>
					<TextField
						label='Название категории'
						placeholder='Например: Здоровье'
						name='category'
						value={categoryName ?? ''}
						onChange={(event) => {
							if (event.target.value?.length > MAX_CHARACTERS) {
								setError(`Максимальное количество символов - ${MAX_CHARACTERS}`);
								return;
							}
							setError('');
							setCategoryName(event.target.value);
						}}
						error={error}
						charactersCounter={[categoryName.length, MAX_CHARACTERS]}
					/>
				</div>
				<Tabs
					value={categoryType}
					onValueChange={(value) => setCategoryType(value as TRANSACTION_OPTION_TYPE)}>
					<TabsList className='bg-tabs mt-[15px] h-[50px] w-full'>
						<TabsTrigger value={EXPENSE}>Расход</TabsTrigger>
						<TabsTrigger value={INCOME}>Доход</TabsTrigger>
					</TabsList>
				</Tabs>
				<div className='m-[24px_2px_11px] flex shrink-0 flex-row items-end justify-between'>
					<div>
						<p className='eyebrow'>Иконка</p>
						<h2 className='text-[18px] tracking-[-.03em]'>Выберите иконку</h2>
					</div>
					<span className='text-[9px] text-[#5f6f84]'>Нажмите, чтобы выбрать</span>
				</div>
				<div className='icon-picker min-h-0 flex-1 overflow-y-auto'>
					{(Object.keys(categoryIcons) as CategoryIconName[]).map((name) => {
						const Icon = categoryIcons[name];
						const selected = name === selectedIcon;
						return (
							<button
								key={name}
								type='button'
								className={`icon-picker-button ${selected ? 'text-button border-button bg-[#2dd4bf1a]' : ''}`}
								onClick={() => setSelectedIcon(name)}>
								<Icon className='size-6' />
								{selected && (
									<Check className='bg-button text-input absolute top-1 right-1 size-3 rounded-full' />
								)}
							</button>
						);
					})}
				</div>
			</div>
			<div className='mt-4 shrink-0'>
				<Button type='submit' disabled={!categoryName || !selectedIcon}>
					Сохранить категорию <Check className='size-4' />
				</Button>
				<p className='mt-[10px] text-center text-[9px] text-[#536277]'>
					Эта кактегория будет доступнка для всех членов семьи.
				</p>
			</div>
		</form>
	);
}
