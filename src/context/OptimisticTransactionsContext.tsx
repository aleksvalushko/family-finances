'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { TRANSACTION_TYPE } from '@/types';

type OPTIMISTIC_TRANSACTION_CONTEXT_TYPE = {
	optimistic: TRANSACTION_TYPE[];
	addOptimistic: (tx: TRANSACTION_TYPE) => void;
	removeOptimistic: (id: string) => void;
};

const OptimisticTransactionsContext = createContext<OPTIMISTIC_TRANSACTION_CONTEXT_TYPE | null>(
	null
);

export function OptimisticTransactionsProvider({ children }: { children: ReactNode }) {
	const [optimistic, setOptimistic] = useState<TRANSACTION_TYPE[]>([]);

	function addOptimistic(tx: TRANSACTION_TYPE) {
		setOptimistic((prev) => {
			const without = prev.filter((item) => item.id !== tx.id);
			return [tx, ...without];
		});
	}
	function removeOptimistic(id: string) {
		setOptimistic((prev) => prev.filter((item) => item.id !== id));
	}

	return (
		<OptimisticTransactionsContext value={{ optimistic, addOptimistic, removeOptimistic }}>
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
