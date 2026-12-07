'use client';

import { Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CategoryIcon } from '@/lib/category-icons';
import { CATEGORY_TYPE } from '@/types';

type Props = {
	categories: CATEGORY_TYPE[];
	selectedId: string | null | undefined;
	onSelectAction: (category: CATEGORY_TYPE) => void;
	/** id категорий, у которых уже есть лимит (только для бюджета) */
	markedIds?: Set<string> | string[];
	className?: string;
};

export function CategoryPicker({
	categories,
	selectedId,
	onSelectAction,
	markedIds,
	className = '',
}: Props) {
	const marked = markedIds instanceof Set ? markedIds : new Set(markedIds ?? []);

	return (
		<div className={`grid grid-cols-6 gap-2 ${className}`}>
			{categories.map((item) => {
				const active = item.id === selectedId;
				const markedItem = marked.has(item.id);

				return (
					<Button
						key={item.id}
						type='button'
						variant='ghost'
						size='auto'
						onClick={() => onSelectAction(item)}
						className={`relative flex h-[65px] flex-col p-[2px] ${
							active ? 'text-button' : 'text-muted-fg'
						}`}>
						<span
							className={`flex h-[45px] w-[45px] items-center justify-center rounded-[12px] border ${
								active ? 'border-button bg-button/10' : 'border-input-border'
							}`}>
							<CategoryIcon name={item.icon} className='size-5' />
						</span>
						{markedItem ? (
							<Check
								className={`absolute top-1.5 right-2 size-2 rounded-full ${
									active ? 'text-button bg-button/20' : 'bg-label text-input'
								}`}
							/>
						) : null}
						<span className='text-[8px]'>{item.name}</span>
					</Button>
				);
			})}
		</div>
	);
}
