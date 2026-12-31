'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { PILLOW_DRAFT, PILLOW_KIND } from '@/types';

type PILLOW_DRAWER_CONTEXT_TYPE = {
	open: boolean;
	draft: PILLOW_DRAFT | null;
	kind: PILLOW_KIND | null;
	openCreate: (kind: PILLOW_KIND) => void;
	openEdit: (draft: PILLOW_DRAFT) => void;
	close: () => void;
};

const PillowDrawerContext = createContext<PILLOW_DRAWER_CONTEXT_TYPE | null>(null);

export function PillowDrawerProvider({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState<boolean>(false);
	const [draft, setDraft] = useState<PILLOW_DRAFT | null>(null);
	const [kind, setKind] = useState<PILLOW_KIND | null>(null);

	function openCreate(kind: PILLOW_KIND) {
		setDraft(null);
		setKind(kind);
		setOpen(true);
	}

	function openEdit(next: PILLOW_DRAFT) {
		setDraft(next);
		setKind(next.kind);
		setOpen(true);
	}

	function close() {
		setKind(null);
		setOpen(false);
	}

	return (
		<PillowDrawerContext value={{ open, draft, kind, openCreate, openEdit, close }}>
			{children}
		</PillowDrawerContext>
	);
}

export function usePillowDrawer() {
	const value = useContext(PillowDrawerContext);
	if (!value) throw new Error('usePillowDrawer вызван вне PillowDrawerProvider');
	return value;
}
