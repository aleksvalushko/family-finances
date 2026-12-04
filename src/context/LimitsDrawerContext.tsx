'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { BUDGET_LIMIT_DRAFT } from '@/types';

type LIMITS_DRAWER_CONTEXT_TYPE = {
	open: boolean;
	draft: BUDGET_LIMIT_DRAFT | null;
	openCreate: () => void;
	openEdit: (draft: BUDGET_LIMIT_DRAFT) => void;
	close: () => void;
};

const LimitsDrawerContext = createContext<LIMITS_DRAWER_CONTEXT_TYPE | null>(null);

export function LimitsDrawerProvider({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState<boolean>(false);
	const [draft, setDraft] = useState<BUDGET_LIMIT_DRAFT | null>(null);

	function openCreate() {
		setDraft(null);
		setOpen(true);
	}

	function openEdit(next: BUDGET_LIMIT_DRAFT) {
		setDraft(next);
		setOpen(true);
	}

	function close() {
		setOpen(false);
	}

	return (
		<LimitsDrawerContext value={{ open, draft, openCreate, openEdit, close }}>
			{children}
		</LimitsDrawerContext>
	);
}

export function useLimitsDrawer() {
	const value = useContext(LimitsDrawerContext);
	if (!value) throw new Error('useLimitsDrawer вызван вне LimitsDrawerProvider');
	return value;
}
