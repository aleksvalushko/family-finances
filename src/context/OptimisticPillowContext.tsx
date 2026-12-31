'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { PILLOW } from '@/types';

type OPTIMISTIC_PILLOW_CONTEXT_TYPE = {
	optimistic: PILLOW[];
	deletedIds: string[];
	error: string;
	addOptimistic: (tx: PILLOW) => void;
	removeOptimistic: (id: string) => void;
	markDeleted: (id: string) => void;
	unmarkDeleted: (id: string) => void;
	setError: (message: string) => void;
};

const OptimisticPillowContext = createContext<OPTIMISTIC_PILLOW_CONTEXT_TYPE | null>(null);

export function OptimisticPillowProvider({ children }: { children: ReactNode }) {
	const [optimistic, setOptimistic] = useState<PILLOW[]>([]);
	const [deletedIds, setDeletedIds] = useState<string[]>([]);
	const [error, setError] = useState('');

	function addOptimistic(tx: PILLOW) {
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
		<OptimisticPillowContext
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
		</OptimisticPillowContext>
	);
}

export function useOptimisticPillow() {
	const value = useContext(OptimisticPillowContext);
	if (!value) throw new Error('useOptimisticPillow вызван вне OptimisticPillowProvider');
	return value;
}
