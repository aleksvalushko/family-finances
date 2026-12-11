'use client';

import { Check } from 'lucide-react';
import Button from '@/components/ui/Button';
import { CategoryIcon } from '@/lib/category-icons';
import { CATEGORY_TYPE } from '@/types';
import { ContextMenu } from '@base-ui/react/context-menu';

type Props = {
	categories: CATEGORY_TYPE[];
	selectedId: string | null | undefined;
	onSelectAction: (category: CATEGORY_TYPE) => void;
	/** id категорий, у которых уже есть лимит (только для бюджета) */
	markedIds?: Set<string> | string[];
	className?: string;
	onEditAction?: (category: CATEGORY_TYPE) => void;
	onDeleteAction?: (category: CATEGORY_TYPE) => void;
};

export function CategoryPicker({
	categories,
	selectedId,
	onSelectAction,
	markedIds,
	className = '',
	onEditAction,
	onDeleteAction,
}: Props) {
	const marked = markedIds instanceof Set ? markedIds : new Set(markedIds ?? []);

	return (
		<div className={`grid grid-cols-6 gap-2 ${className}`}>
			{categories.map((item) => {
				const active = item.id === selectedId;
				const markedItem = marked.has(item.id);

				return (
					<ContextMenu.Root key={item.id}>
						<ContextMenu.Trigger className='block'>
							<Button
								type='button'
								variant='ghost'
								size='auto'
								onClick={() => onSelectAction(item)}
								className={`relative flex h-[74px] w-full flex-col items-center justify-start gap-1 p-0.5 ${
									active ? 'text-button' : 'text-muted-fg'
								}`}>
								<span
									className={`flex size-[45px] shrink-0 items-center justify-center rounded-[12px] border ${
										active ? 'border-button bg-button/10' : 'border-input-border'
									}`}>
									<CategoryIcon name={item.icon} className='size-5 shrink-0' />
								</span>
								{markedItem ? (
									<Check
										className={`absolute top-1.5 right-2 size-2 rounded-full ${
											active ? 'text-button bg-button/20' : 'bg-label text-input'
										}`}
									/>
								) : null}
								<span className='line-clamp-2 w-full text-center text-[8px] leading-tight'>
									{item.name}
								</span>
							</Button>
						</ContextMenu.Trigger>
						<ContextMenu.Portal>
							<ContextMenu.Positioner className='z-[60]'>
								<ContextMenu.Popup className='bg-surface-1 border-input-border min-w-[140px] rounded-[12px] border p-1'>
									<ContextMenu.Item
										className='hover:bg-surface-2 flex w-full cursor-pointer rounded-[8px] px-3 py-2 text-left text-[13px]'
										onClick={() => onEditAction?.(item)}>
										Изменить
									</ContextMenu.Item>
									<ContextMenu.Item
										className='text-danger hover:bg-surface-2 flex w-full cursor-pointer rounded-[8px] px-3 py-2 text-left text-[13px]'
										onClick={() => onDeleteAction?.(item)}>
										Удалить
									</ContextMenu.Item>
								</ContextMenu.Popup>
							</ContextMenu.Positioner>
						</ContextMenu.Portal>
					</ContextMenu.Root>
				);
			})}
		</div>
	);
}
