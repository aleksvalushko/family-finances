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
					? 'flex h-dvh flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[calc(3.5rem+max(20px,env(safe-area-inset-bottom)))]'
					: 'flex h-dvh flex-col overflow-hidden pt-[env(safe-area-inset-top)] pb-[max(1.25rem,env(safe-area-inset-bottom))]'
			}>
			<div
				aria-hidden
				className='bg-background pointer-events-none fixed inset-x-0 top-0 z-40 h-[env(safe-area-inset-top)]'
			/>
			{children}
		</div>
	);
}
