'use client';

import { Check } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import TextField from '@/components/ui/TextField';
import { Suspense, useState } from 'react';
import {
	CategoryIcon,
	CategoryIconName,
	categoryIcons,
	categoryPickerNames,
} from '@/lib/category-icons';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { EXPENSE, INCOME } from '@/constants';
import { TRANSACTION_OPTION_TYPE } from '@/types';
import BackButton from '@/components/ui/BackButton';
import { SplitPage } from '@/components/pages/SplitPage';
import { CategoriesNewFallback } from '@/app/(app)/categories/new/CategoriesNewFallback';
import { useCategories } from '@/context/CategoriesContext';
import { createCategory, updateCategory } from '@/app/(app)/actions';
import { SubmitButton } from '@/components/ui/SubmitButton';

const MAX_CHARACTERS = 20;

function NewCategoryForm() {
	const router = useRouter();
	const categoryId = useSearchParams().get('id');
	const existing = useCategories().find((item) => item.id === categoryId) ?? null;
	const [error, setError] = useState('');
	const [categoryName, setCategoryName] = useState(existing?.name ?? '');
	const [selectedIcon, setSelectedIcon] = useState<CategoryIconName>(
		existing?.icon && existing.icon in categoryIcons
			? (existing.icon as CategoryIconName)
			: 'Groceries'
	);
	const [categoryType, setCategoryType] = useState<TRANSACTION_OPTION_TYPE>(
		existing?.type ?? EXPENSE
	);

	return (
		<form
			onSubmit={async (event) => {
				event.preventDefault();

				if (!categoryName.trim()) {
					setError('Введите название');
					return;
				}

				let response = null;

				if (existing) {
					response = await updateCategory({
						id: existing.id,
						name: categoryName,
						icon: selectedIcon,
					});
				} else {
					response = await createCategory({
						name: categoryName,
						icon: selectedIcon,
						type: categoryType,
					});
				}

				if (response?.error) {
					setError(response.error);
					return;
				}

				setCategoryName('');
				setError('');
				setSelectedIcon('Groceries');
				setCategoryType(EXPENSE);
				router.back();
			}}
			className='flex min-h-0 flex-1 flex-col overflow-hidden'>
			<SplitPage
				header={
					<div className='flex items-end justify-between'>
						<BackButton />
						<span className='text-center'>
							<p className='eyebrow'>Настройка</p>
							<h1 className='text-[24px] font-bold tracking-[-.04em]'>
								{existing ? 'Категория' : 'Новая категория'}
							</h1>
						</span>
						<div className='h-[44px] w-[44px]' />
					</div>
				}
				left={
					<div className='category-preview-card tablet:mt-0 tablet:h-full tablet:flex-1 tablet:justify-center'>
						<div className='eyebrow tablet:text-center w-full text-left'>Предпросмотр</div>
						<div className='category-preview-icon'>
							<CategoryIcon name={selectedIcon} className='text-button size-8' />
						</div>
						<h2 className='mt-[13px] mb-[2px] text-[18px] tracking-[-.03em]'>
							{categoryName || 'Название категории'}
						</h2>
						<p className='text-muted-fg m-0 text-[10px]'>Категория вашего семейного бюджета</p>
					</div>
				}
				right={
					<div className='flex h-full min-h-0 flex-col'>
						<div className='shrink-0'>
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
						{!existing && (
							<Tabs
								value={categoryType}
								onValueChange={(value) => setCategoryType(value as TRANSACTION_OPTION_TYPE)}>
								<TabsList className='bg-tabs mt-[15px] h-[50px] w-full shrink-0'>
									<TabsTrigger value={EXPENSE}>Расход</TabsTrigger>
									<TabsTrigger value={INCOME}>Доход</TabsTrigger>
								</TabsList>
							</Tabs>
						)}
						<div className='m-[24px_2px_11px] flex shrink-0 flex-row items-end justify-between'>
							<div>
								<p className='eyebrow'>Иконка</p>
								<h2 className='text-[18px] tracking-[-.03em]'>Выберите иконку</h2>
							</div>
							<span className='text-muted-fg text-[9px]'>Нажмите, чтобы выбрать</span>
						</div>
						<div className='icon-picker min-h-0 flex-1 overflow-y-auto'>
							{categoryPickerNames.map((name) => {
								const Icon = categoryIcons[name];
								const selected = name === selectedIcon;
								return (
									<button
										key={name}
										type='button'
										className={`icon-picker-button ${selected ? 'text-button border-button bg-button/20' : ''}`}
										onClick={() => setSelectedIcon(name)}>
										<Icon className='size-6' />
										{selected && (
											<Check className='bg-button text-input absolute top-1 right-1 size-3 rounded-full' />
										)}
									</button>
								);
							})}
						</div>
						<div className='mt-4 shrink-0'>
							<SubmitButton disabled={!categoryName || !selectedIcon}>
								{existing ? 'Сохранить' : 'Создать категорию'} <Check className='size-4' />
							</SubmitButton>
							<p className='text-muted-fg mt-[10px] text-center text-[9px]'>
								Эта категория будет доступна для всех членов семьи.
							</p>
						</div>
					</div>
				}
			/>
		</form>
	);
}

function NewCategoryFormGate() {
	const id = useSearchParams().get('id') ?? 'new';
	return <NewCategoryForm key={id} />;
}

export default function NewCategoryPage() {
	return (
		<Suspense fallback={<CategoriesNewFallback />}>
			<NewCategoryFormGate />
		</Suspense>
	);
}
