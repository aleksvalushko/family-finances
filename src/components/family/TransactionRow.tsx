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
import { useFamilyMember, useFamilyMembers } from '@/context/FamilyMembersContext';
import { getShortName } from '@/lib/shortName';
import { EXPENSE, INCOME, MEMBERS_AVATAR_COLORS } from '@/constants';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';

export function TransactionRow({
	transaction,
	amount,
}: {
	transaction: TRANSACTION_TYPE;
	amount: string;
}) {
	const { openEdit } = useTransactionDrawer();
	const { markDeleted, unmarkDeleted, setError } = useOptimisticTransactions();
	const [actionsKey, setActionsKey] = useState(0);
	const startX = useRef(0);
	const members = useFamilyMembers();
	const author = useFamilyMember(transaction.userId);

	const showAuthor = members.length > 1;
	const authorName = author?.displayName ?? '';
	const authorShort = authorName ? getShortName(authorName) : '?';
	const authorColor = author?.color ?? MEMBERS_AVATAR_COLORS[0];

	function getAmount(value: string, type: TRANSACTION_OPTION_TYPE): string {
		return type === EXPENSE ? `- ${value}` : `+ ${value}`;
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
			userId: transaction.userId,
			amount: Number(transaction.amount),
			type: transaction.type,
			note: transaction.note,
			categoryId: transaction.categoryId ?? null,
			createdAt: new Date(transaction.created_at),
		});
	}

	async function removeTransaction() {
		markDeleted(transaction.id);
		const result = await deleteTransaction(transaction.id);

		if (result?.error) {
			unmarkDeleted(transaction.id);
			setError(result.error);
		}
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
							className={`relative grid h-[41px] w-[41px] place-items-center rounded-[10px] ${transaction.type === INCOME ? 'text-button bg-button/10' : 'bg-surface-2 text-muted-fg'}`}>
							<CategoryIcon name={transaction.categories?.icon} className='size-4' />
							{showAuthor ? (
								<span
									title={authorName || 'Участник'}
									aria-label={authorName || 'Участник'}
									className='absolute -right-1 -bottom-1 grid h-[16px] w-[16px] place-items-center rounded-full border text-[8px] font-bold'
									style={{
										backgroundColor: authorColor.bg,
										color: authorColor.fg,
										borderColor: authorColor.fg,
									}}>
									{authorShort}
								</span>
							) : null}
						</div>
						<div className='ml-[12px] flex flex-col'>
							<span className='text-[13px] font-semibold'>{transaction.categories?.name}</span>
							<span className='text-muted-fg text-[11px]'>{transaction.note}</span>
						</div>
					</div>
					<div className='ml-[12px] flex flex-col items-end'>
						<span
							className={`text-[13px] font-semibold ${transaction.type === INCOME ? 'text-button' : ''}`}>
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
