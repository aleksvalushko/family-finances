import { useState } from 'react';
import { TRANSACTION_DRAFT, TRANSACTION_OPTION_TYPE } from '@/types';
import { EXPENSE, INCOME } from '@/constants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { Transaction } from '@/components/family/Transaction';
import {
	createTransaction as createTransactionToDb,
	updateTransaction as updateTransactionInDB,
} from '@/app/(app)/actions';
import { useCategories } from '@/context/CategoriesContext';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';
import { TRANSACTION_TYPE } from '@/types';
import { useCurrentMember } from '@/context/FamilyMembersContext';

export function DrawerForm({
	draft,
	close,
}: {
	draft: TRANSACTION_DRAFT | null;
	close: () => void;
}) {
	const categories = useCategories();
	const { addOptimistic, removeOptimistic, setError: setPageError } = useOptimisticTransactions();
	const currentMember = useCurrentMember();

	const [amount, setAmount] = useState(draft?.amount ?? 0);
	const [note, setNote] = useState(draft?.note ?? '');
	const [categoryId, setCategoryId] = useState(draft?.categoryId ?? '');
	const [type, setType] = useState<TRANSACTION_OPTION_TYPE>(draft?.type ?? EXPENSE);
	const initialRaw = draft ? draft.amount.toFixed(2).replace('.', ',') : '0';
	const [error, setError] = useState('');
	const [createdAt, setCreatedAt] = useState(() => draft?.createdAt ?? new Date());

	async function createTransaction(type: TRANSACTION_OPTION_TYPE) {
		if (amount <= 0) return;

		const id = draft?.id ?? crypto.randomUUID();
		const category = categories.find((item) => item.id === categoryId) ?? null;
		const noteValue = note.trim() === '' ? null : note.trim();

		const userId = draft?.userId ?? currentMember?.id;
		if (!userId) return;

		const optimisticRow: TRANSACTION_TYPE = {
			id,
			userId,
			amount,
			type,
			note: noteValue,
			created_at: new Date(createdAt).toISOString(),
			categoryId: categoryId || null,
			categories: category ? { name: category.name, icon: category.icon } : null,
		};

		if (category && category.type !== type) {
			setError('Выберите категорию этого типа');
			return;
		}

		setError('');
		setPageError('');
		addOptimistic(optimisticRow);
		close();

		const result = draft
			? await updateTransactionInDB({
					id,
					userId,
					amount,
					type,
					note: noteValue,
					categoryId: categoryId || null,
					createdAt,
				})
			: await createTransactionToDb({
					id,
					amount,
					type,
					note: noteValue,
					categoryId: categoryId || null,
					createdAt,
				});

		if (result?.error) {
			removeOptimistic(id);
			setPageError(result.error);
		}
	}

	return (
		<div className='flex h-full min-h-0 flex-col gap-2 px-3'>
			{error && <p className='text-danger px-2 text-sm'>{error}</p>}
			<Tabs
				value={type}
				onValueChange={(value) => {
					const next = value as TRANSACTION_OPTION_TYPE;
					setType(next);

					const selected = categories.find((item) => item.id === categoryId);
					if (selected && selected.type !== next) {
						setCategoryId('');
					}
				}}
				className='flex min-h-0 flex-1 flex-col'>
				<TabsList className='bg-tabs mt-[15px] h-[50px] w-full shrink-0'>
					<TabsTrigger value={EXPENSE}>Расход</TabsTrigger>
					<TabsTrigger value={INCOME}>Доход</TabsTrigger>
				</TabsList>
				<TabsContent value={EXPENSE} className='flex min-h-0 flex-1 flex-col'>
					<Transaction
						key={draft?.id ?? 'new'}
						initialRaw={initialRaw}
						createTransaction={createTransaction}
						transactionType={EXPENSE}
						setAmountAction={setAmount}
						categoryId={categoryId}
						setCategoryIdAction={setCategoryId}
						note={note}
						setNoteAction={setNote}
						createdAt={createdAt}
						setCreatedAtAction={setCreatedAt}
					/>
				</TabsContent>
				<TabsContent value={INCOME} className='flex min-h-0 flex-1 flex-col'>
					<Transaction
						key={draft?.id ?? 'new'}
						initialRaw={initialRaw}
						createTransaction={createTransaction}
						transactionType={INCOME}
						setAmountAction={setAmount}
						categoryId={categoryId}
						setCategoryIdAction={setCategoryId}
						note={note}
						setNoteAction={setNote}
						createdAt={createdAt}
						setCreatedAtAction={setCreatedAt}
					/>
				</TabsContent>
			</Tabs>
		</div>
	);
}
