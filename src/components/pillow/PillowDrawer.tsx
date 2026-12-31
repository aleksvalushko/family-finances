'use client';

import { AppDrawer } from '@/components/AppDrawer';
import { usePillowDrawer } from '@/context/PillowDrawerContext';
import { DEPOSIT } from '@/constants';
import { useState } from 'react';
import { PillowForm } from '@/components/pillow/PillowForm';
import { createPillowEntry } from '@/app/(app)/actions';

export function PillowDrawer() {
	const { open, draft, kind, close } = usePillowDrawer();
	const isEdit = Boolean(draft?.id);
	const currentKind = draft?.kind ?? kind;

	const [createdAt, setCreatedAt] = useState(() => draft?.createdAt ?? new Date());
	const [note, setNote] = useState(() => draft?.note ?? '');
	const [amount, setAmount] = useState(draft?.amount ?? 0);

	const initialRaw = draft ? draft.amount.toFixed(2).replace('.', ',') : '0';

	async function save() {
		const id = draft?.id ?? crypto.randomUUID();

		if (!currentKind) return;

		await createPillowEntry({
			id,
			amount,
			kind: currentKind,
			note: note.trim() === '' ? null : note.trim(),
			createdAt,
		});
		close();
	}

	return (
		<AppDrawer
			open={open}
			onCloseAction={close}
			eyebrow={isEdit ? 'Редактирование' : 'Подушка'}
			title={isEdit ? 'Редактировать запись' : currentKind === DEPOSIT ? 'Отложить' : 'Забрать'}
			contentScroll={false}>
			<div className='flex h-full min-h-0 flex-col gap-2 px-3'>
				<PillowForm
					initialRaw={initialRaw}
					createdAt={createdAt}
					setCreatedAtAction={setCreatedAt}
					noteLabel={currentKind === DEPOSIT ? 'Заметка' : 'Зачем забираем'}
					note={note}
					setNoteAction={setNote}
					setAmountAction={setAmount}
					saveAction={save}
					infoMessage={
						currentKind === DEPOSIT
							? 'Сумма уйдёт из месячного баланса'
							: 'Деньги вернутся в месячный баланс'
					}
				/>
			</div>
		</AppDrawer>
	);
}
