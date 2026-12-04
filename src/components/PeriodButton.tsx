'use client';

import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Drawer } from '@base-ui/react/drawer';
import { usePeriodDrawer } from '@/context/PeriodDrawerContext';
import { ActivityDrawerForm } from '@/components/activity/ActivityDrawerForm';

const visibleOn = ['/activity', '/budget', '/budget/analytics'];

export function PeriodButton() {
	const pathname = usePathname();
	const { open, close } = usePeriodDrawer();

	if (!visibleOn.includes(pathname)) return null;

	return (
		<Drawer.Root
			open={open}
			onOpenChange={(next) => {
				if (!next) close();
			}}>
			<Drawer.Portal>
				<Drawer.Backdrop className='fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0' />
				<Drawer.Viewport className='fixed inset-0 z-50 flex items-end'>
					<Drawer.Popup className='bg-drawer-background w-full [transform:translateY(var(--drawer-swipe-movement-y))] rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full'>
						<Drawer.Title>
							<div className='flex items-center justify-between'>
								<div>
									<p className='eyebrow items-start'>Отчетный период</p>
									<h2 className='text-[22px] font-normal tracking-[-.04em]'>Выбрать период</h2>
								</div>
								<Drawer.Close
									render={
										<Button
											aria-label='Закрыть'
											className='border-input-border h-11 w-11 rounded-full border bg-[#132131] p-0 text-[#8291a4] shadow-none'
										/>
									}>
									<X />
								</Drawer.Close>
							</div>
						</Drawer.Title>
						<Drawer.Content>
							<ActivityDrawerForm key={String(open)} closeAction={close} />
						</Drawer.Content>
					</Drawer.Popup>
				</Drawer.Viewport>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
