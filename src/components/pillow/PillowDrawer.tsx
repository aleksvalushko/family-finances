'use client';

import { AppDrawer } from '@/components/AppDrawer';
import { usePillowDrawer } from '@/context/PillowDrawerContext';
import { DEPOSIT } from '@/constants';
import { useState } from 'react';
import { PillowForm } from '@/components/pillow/PillowForm';
import { createPillowEntry, updatePillowEntry } from '@/app/(app)/actions';
import { useCurrentMember } from '@/context/FamilyMembersContext';
import { PILLOW } from '@/types';
import { useOptimisticPillow } from '@/context/OptimisticPillowContext';

export function PillowDrawer() {
	const { open, draft, kind, close } = usePillowDrawer();
	const isEdit = Boolean(draft?.id);
	const currentKind = draft?.kind ?? kind;
	const currentMember = useCurrentMember();
	const { addOptimistic, removeOptimistic, setError } = useOptimisticPillow();

	const [createdAt, setCreatedAt] = useState(() => draft?.createdAt ?? new Date());
	const [note, setNote] = useState(() => draft?.note ?? '');
	const [amount, setAmount] = useState(draft?.amount ?? 0);

	const initialRaw = draft ? draft.amount.toFixed(2).replace('.', ',') : '0';

	async function save() {
		if (amount <= 0) return;

		const id = draft?.id ?? crypto.randomUUID();
		const noteValue = note.trim() === '' ? null : note.trim();

		if (!currentKind) return;

		const userId = draft?.userId ?? currentMember?.id;
		if (!userId) return;

		const optimisticRow: PILLOW = {
			id,
			userId,
			amount,
			kind: currentKind,
			note: noteValue,
			createdAt: new Date(createdAt).toISOString(),
		};

		setError('');
		addOptimistic(optimisticRow);
		close();

		const result = draft
			? await updatePillowEntry({
					id,
					userId,
					amount,
					kind: currentKind,
					note: noteValue,
					createdAt,
				})
			: await createPillowEntry({
					id,
					amount,
					kind: currentKind,
					note: noteValue,
					createdAt,
				});

		if (result?.error) {
			removeOptimistic(id);
			setError(result.error);
		}
	}

	return (
		<AppDrawer
			open={open}
			onCloseAction={close}
			eyebrow={isEdit ? 'Редактирование' : 'Копилка'}
			title={isEdit ? 'Редактировать запись' : currentKind === DEPOSIT ? 'Отложить' : 'Забрать'}
			contentScroll={false}>
			<div className='flex h-full min-h-0 flex-col gap-2 px-3'>
				<PillowForm
					initialRaw={initialRaw}
					createdAt={createdAt}
					setCreatedAtAction={setCreatedAt}
					kind={currentKind}
					note={note}
					setNoteAction={setNote}
					setAmountAction={setAmount}
					saveAction={save}
				/>
			</div>
		</AppDrawer>
	);
}
