'use client';

import { CategoryIcon } from '@/lib/category-icons';
import { deleteTransaction } from '@/app/(app)/actions';
import { TRANSACTION_OPTION_TYPE, TRANSACTION_TYPE } from '@/types';
import { Pencil, Trash } from 'lucide-react';
import { useRef, useState } from 'react';
import { useTransactionDrawer } from '@/context/TransactionDrawerContext';
import {
	SwipeableList,
	SwipeableListItem,
	SwipeAction,
	TrailingActions,
	Type,
} from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css';
import { usePending } from '@/context/PendingContext';

export function TransactionRow({
	transaction,
	amount,
}: {
	transaction: TRANSACTION_TYPE;
	amount: string;
}) {
	const { openEdit } = useTransactionDrawer();
	const run = usePending();
	const [actionsKey, setActionsKey] = useState(0);
	const startX = useRef(0);

	function getAmount(value: string, type: TRANSACTION_OPTION_TYPE): string {
		return type === 'expense' ? `- ${value}` : `+ ${value}`;
	}

	function getTransactionTime(date: string): string {
		return new Intl.DateTimeFormat('ru-RU', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
			timeZone: 'Europe/Minsk',
		}).format(new Date(date));
	}

	function updateTransaction() {
		openEdit({
			id: transaction.id,
			amount: Number(transaction.amount),
			type: transaction.type,
			note: transaction.note,
			categoryId: transaction.categoryId ?? null,
			createdAt: new Date(transaction.created_at),
		});
	}

	function removeTransaction() {
		run(async () => {
			await deleteTransaction(transaction.id);
		});
	}

	function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
		startX.current = event.clientX;
	}

	function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
		if (Math.abs(event.clientX - startX.current) > 10) return;

		const transform = event.currentTarget.parentElement?.style.transform ?? '';
		const opened = transform !== '' && !transform.endsWith('(0px)') && !transform.endsWith('(0)');

		if (opened) {
			setActionsKey((key) => key + 1);
			return;
		}

		updateTransaction();
	}

	return (
		<SwipeableList key={actionsKey} type={Type.IOS} fullSwipe={false}>
			<SwipeableListItem
				trailingActions={
					<TrailingActions>
						<SwipeAction onClick={updateTransaction}>
							<span className='bg-swipe-edit flex h-full w-[71px] items-center !justify-center border-b text-white'>
								<Pencil className='size-5' />
							</span>
						</SwipeAction>
						<SwipeAction onClick={removeTransaction}>
							<span className='bg-swipe-delete flex h-full w-[71px] items-center !justify-center border-b text-white'>
								<Trash className='size-5' />
							</span>
						</SwipeAction>
					</TrailingActions>
				}>
				<div
					onPointerDown={onPointerDown}
					onPointerUp={onPointerUp}
					className='border-input-border flex h-[70px] w-full items-center justify-between border-b bg-transparent px-[10px] py-[14px]'>
					<div className='flex flex-row items-center gap-[2px]'>
						<div
							className={`grid h-[41px] w-[41px] place-items-center rounded-[10px] ${transaction.type === 'income' ? 'text-button bg-button/10' : 'bg-surface-2 text-muted-fg'}`}>
							<CategoryIcon name={transaction.categories?.icon} className='size-4' />
						</div>
						<div className='ml-[12px] flex flex-col'>
							<span className='text-[13px] font-semibold'>{transaction.categories?.name}</span>
							<span className='text-muted-fg text-[11px]'>{transaction.note}</span>
						</div>
					</div>
					<div className='ml-[12px] flex flex-col items-end'>
						<span
							className={`text-[13px] font-semibold ${transaction.type === 'income' ? 'text-button' : ''}`}>
							{getAmount(amount, transaction.type)}
						</span>
						<time dateTime={transaction.created_at} className='text-muted-fg text-[11px]'>
							{getTransactionTime(transaction.created_at)}
						</time>
					</div>
				</div>
			</SwipeableListItem>
		</SwipeableList>
	);
}
