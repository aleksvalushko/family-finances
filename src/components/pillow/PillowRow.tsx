'use client';

import { PILLOW, PILLOW_KIND } from '@/types';
import { MoveDownRight, MoveUpRight, Pencil, Trash } from 'lucide-react';
import { useRef, useState } from 'react';
import {
	SwipeableList,
	SwipeableListItem,
	SwipeAction,
	TrailingActions,
	Type,
} from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css';
import { useFamilyMember } from '@/context/FamilyMembersContext';
import { DEPOSIT, WITHDRAW } from '@/constants';
import { usePillowDrawer } from '@/context/PillowDrawerContext';
import { deletePillowEntry } from '@/app/(app)/actions';
import { useOptimisticPillow } from '@/context/OptimisticPillowContext';

export function PillowRow({ pillow, amount }: { pillow: PILLOW; amount: string }) {
	const { openEdit } = usePillowDrawer();
	const { markDeleted, unmarkDeleted, setError } = useOptimisticPillow();
	const [actionsKey, setActionsKey] = useState(0);
	const startX = useRef(0);
	const author = useFamilyMember(pillow.userId);

	const authorName = author?.displayName ?? '';

	function getAmount(value: string, type: PILLOW_KIND): string {
		return type === WITHDRAW ? `- ${value}` : `+ ${value}`;
	}

	function getPillowTime(date: string): string {
		return new Intl.DateTimeFormat('ru-RU', {
			hour: '2-digit',
			minute: '2-digit',
			hour12: false,
			timeZone: 'Europe/Minsk',
		}).format(new Date(date));
	}

	function updatePillow() {
		openEdit({
			id: pillow.id,
			userId: pillow.userId,
			amount: Number(pillow.amount),
			kind: pillow.kind,
			note: pillow.note,
			createdAt: new Date(pillow.createdAt),
		});
	}

	async function removePillow() {
		markDeleted(pillow.id);
		const result = await deletePillowEntry(pillow.id);

		if (result?.error) {
			unmarkDeleted(pillow.id);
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

		updatePillow();
	}

	return (
		<SwipeableList key={actionsKey} type={Type.IOS} fullSwipe={false}>
			<SwipeableListItem
				trailingActions={
					<TrailingActions>
						<SwipeAction onClick={updatePillow}>
							<span className='bg-swipe-edit flex h-full w-[71px] items-center !justify-center border-b text-white'>
								<Pencil className='size-5' />
							</span>
						</SwipeAction>
						<SwipeAction onClick={removePillow}>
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
							className={`relative grid h-[41px] w-[41px] place-items-center rounded-[10px] ${pillow.kind === DEPOSIT ? 'text-button bg-button/10' : 'bg-surface-2 text-muted-fg'}`}>
							{pillow.kind === DEPOSIT ? (
								<MoveDownRight className='size-5' />
							) : (
								<MoveUpRight className='size-5' />
							)}
						</div>
						<div className='ml-[12px] flex flex-col'>
							<span className='text-[13px] font-semibold'>{authorName}</span>
							<span className='text-muted-fg text-[11px]'>{pillow.note}</span>
						</div>
					</div>
					<div className='ml-[12px] flex flex-col items-end'>
						<span
							className={`text-[13px] font-semibold ${pillow.kind === DEPOSIT ? 'text-button' : ''}`}>
							{getAmount(amount, pillow.kind)}
						</span>
						<time dateTime={pillow.createdAt} className='text-muted-fg text-[11px]'>
							{getPillowTime(pillow.createdAt)}
						</time>
					</div>
				</div>
			</SwipeableListItem>
		</SwipeableList>
	);
}
