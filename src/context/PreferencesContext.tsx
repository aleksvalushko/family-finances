'use client';

import { createContext, ReactNode, useContext } from 'react';
import { PREFERENCES } from '@/types';

const PreferencesContext = createContext<PREFERENCES | null>(null);

export function PreferencesProvider({
	preferences,
	children,
}: {
	preferences: PREFERENCES;
	children: ReactNode;
}) {
	return <PreferencesContext value={preferences}>{children}</PreferencesContext>;
}

export function usePreferences() {
	return useContext(PreferencesContext);
}
