'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export function AppShell({ children }: { children: ReactNode }) {
	const pathname = usePathname();
	const withNav = !pathname.startsWith('/categories');

	return (
		<div className='bg-background flex h-dvh flex-col overflow-hidden'>
			<div
				aria-hidden
				className='bg-background shrink-0'
				style={{
					height: 'max(47px, env(safe-area-inset-top, 0px))',
				}}
			/>

			<div
				className={
					withNav
						? 'flex min-h-0 flex-1 flex-col overflow-hidden pb-[calc(3.5rem+max(34px,env(safe-area-inset-bottom,0px)))]'
						: 'flex min-h-0 flex-1 flex-col overflow-hidden pb-[max(1.25rem,env(safe-area-inset-bottom,0px))]'
				}>
				{children}
			</div>
		</div>
	);
}