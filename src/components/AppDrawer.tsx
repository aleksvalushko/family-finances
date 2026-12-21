'use client';

import { ReactNode } from 'react';
import { CircleX } from 'lucide-react';
import { Drawer } from '@base-ui/react/drawer';
import Button from '@/components/ui/Button';

type Props = {
	open: boolean;
	onCloseAction: () => void;
	eyebrow: string;
	title: string;
	children: ReactNode;
	trigger?: ReactNode;
	contentScroll?: boolean;
};

import { useSyncExternalStore } from 'react';

function subscribe(query: string, onStoreChange: () => void) {
	const mql = window.matchMedia(query);
	mql.addEventListener('change', onStoreChange);
	return () => mql.removeEventListener('change', onStoreChange);
}

export function useMediaQuery(query: string, defaultMatches = false) {
	return useSyncExternalStore(
		(onStoreChange) => subscribe(query, onStoreChange),
		() => window.matchMedia(query).matches,
		() => defaultMatches
	);
}

export function AppDrawer({
	open,
	onCloseAction,
	eyebrow,
	title,
	children,
	trigger,
	contentScroll = true,
}: Props) {
	const isDesktop = useMediaQuery('(min-width: 68.75rem)', false);

	return (
		<Drawer.Root
			open={open}
			swipeDirection={isDesktop ? 'right' : 'down'}
			onOpenChange={(next) => {
				if (!next) onCloseAction();
			}}>
			{trigger}
			<Drawer.Portal>
				<Drawer.Backdrop className='fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0' />
				<Drawer.Viewport className='desktop:items-stretch desktop:justify-end fixed inset-0 z-50 flex items-end justify-center'>
					<Drawer.Popup className='bg-drawer-background desktop:h-full desktop:max-w-[550px] desktop:rounded-none desktop:rounded-l-3xl desktop:pb-4 desktop:[transform:translateX(var(--drawer-swipe-movement-x))] desktop:data-ending-style:translate-x-full desktop:data-ending-style:translate-y-0 desktop:data-starting-style:translate-x-full desktop:data-starting-style:translate-y-0 flex max-h-[100dvh] w-full max-w-[700px] [transform:translateY(var(--drawer-swipe-movement-y))] flex-col rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full'>
						<Drawer.Title className='shrink-0'>
							<div className='flex items-center justify-between'>
								<div>
									<p className='eyebrow items-start'>{eyebrow}</p>
									<h2 className='text-[22px] font-normal tracking-[-.04em]'>{title}</h2>
								</div>
								<Drawer.Close
									render={
										<Button
											aria-label='Закрыть'
											className='border-input-border bg-surface-2 text-muted-fg h-11 w-11 rounded-full border p-0 shadow-none'
										/>
									}>
									<CircleX />
								</Drawer.Close>
							</div>
						</Drawer.Title>
						<Drawer.Content
							className={`-mx-3 min-h-0 flex-1 overscroll-contain ${
								contentScroll ? 'overflow-y-auto' : 'flex flex-col overflow-hidden'
							}`}>
							{children}
						</Drawer.Content>
					</Drawer.Popup>
				</Drawer.Viewport>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
