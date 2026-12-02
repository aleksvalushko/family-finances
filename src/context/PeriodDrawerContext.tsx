'use client';

import { createContext, ReactNode, useContext, useState } from 'react';

type PERIOD_DRAWER_CONTEXT = {
	open: boolean;
	openChoose: () => void;
	close: () => void;
};

const PeriodDrawerContext = createContext<PERIOD_DRAWER_CONTEXT | null>(null);

export function PeriodDrawerProvider({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState<boolean>(false);

	function openChoose() {
		setOpen(true);
	}

	function close() {
		setOpen(false);
	}

	return <PeriodDrawerContext value={{ open, openChoose, close }}>{children}</PeriodDrawerContext>;
}

export function usePeriodDrawer() {
	const value = useContext(PeriodDrawerContext);
	if (!value) throw new Error('usePeriodDrawer вызван вне PeriodDrawerProvider');
	return value;
}
