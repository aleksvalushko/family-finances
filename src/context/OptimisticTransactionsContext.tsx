'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { TRANSACTION_TYPE } from '@/types';

type OPTIMISTIC_TRANSACTION_CONTEXT_TYPE = {
	optimistic: TRANSACTION_TYPE[];
	deletedIds: string[];
	error: string;
	addOptimistic: (tx: TRANSACTION_TYPE) => void;
	removeOptimistic: (id: string) => void;
	markDeleted: (id: string) => void;
	unmarkDeleted: (id: string) => void;
	setError: (message: string) => void;
};

const OptimisticTransactionsContext = createContext<OPTIMISTIC_TRANSACTION_CONTEXT_TYPE | null>(
	null
);

export function OptimisticTransactionsProvider({ children }: { children: ReactNode }) {
	const [optimistic, setOptimistic] = useState<TRANSACTION_TYPE[]>([]);
	const [deletedIds, setDeletedIds] = useState<string[]>([]);
	const [error, setError] = useState('');

	function addOptimistic(tx: TRANSACTION_TYPE) {
		setOptimistic((prev) => {
			const without = prev.filter((item) => item.id !== tx.id);
			return [tx, ...without];
		});
		setDeletedIds((prev) => prev.filter((id) => id !== tx.id));
	}

	function removeOptimistic(id: string) {
		setOptimistic((prev) => prev.filter((item) => item.id !== id));
	}

	function markDeleted(id: string) {
		setDeletedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
		setOptimistic((prev) => prev.filter((item) => item.id !== id));
	}

	function unmarkDeleted(id: string) {
		setDeletedIds((prev) => prev.filter((item) => item !== id));
	}

	return (
		<OptimisticTransactionsContext
			value={{
				optimistic,
				deletedIds,
				error,
				addOptimistic,
				removeOptimistic,
				markDeleted,
				unmarkDeleted,
				setError,
			}}>
			{children}
		</OptimisticTransactionsContext>
	);
}

export function useOptimisticTransactions() {
	const value = useContext(OptimisticTransactionsContext);
	if (!value)
		throw new Error('useOptimisticTransactions вызван вне OptimisticTransactionsProvider');
	return value;
}
