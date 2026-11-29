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
					? 'flex h-dvh flex-col overflow-hidden pt-[max(27px,env(safe-area-inset-top))] pb-[calc(2.75rem+env(safe-area-inset-bottom))]'
					: 'flex h-dvh flex-col overflow-hidden pt-[max(27px,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]'
			}>
			{children}
		</div>
	);
}
