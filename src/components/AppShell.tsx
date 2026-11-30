'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export function AppShell({ children }: { children: ReactNode }) {
	const pathname = usePathname();
	const withNav = !pathname.startsWith('/categories');

	return (
		<div
			className={
				withNav
					? 'bg-background flex h-dvh flex-col overflow-hidden pb-[calc(3.5rem+34px)]'
					: 'bg-background flex h-dvh flex-col overflow-hidden pb-5'
			}>
			{children}
		</div>
	);
}
