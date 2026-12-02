'use client';

import { usePathname } from 'next/navigation';
import { Plus, X } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Drawer } from '@base-ui/react/drawer';
import { useTransactionDrawer } from '@/context/TransactionDrawerContext';
import { DrawerForm } from '@/components/family/DrawerForm';

const visibleOn = ['/', '/activity'];

export function AddButton() {
	const pathname = usePathname();
	const { open, draft, openCreate, close } = useTransactionDrawer();

	if (!visibleOn.includes(pathname)) return null;

	return (
		<Drawer.Root
			open={open}
			onOpenChange={(next) => {
				if (!next) close();
			}}>
			<Drawer.Trigger
				render={
					<Button
						aria-label='Добавить'
						className='ring-background fixed right-[45%] bottom-[calc(3.5rem+28px)] z-30 h-[48px] w-[48px] rounded-full p-0 shadow-[0_8px_24px_#2dd4bf47] ring-[5px] outline-none'
						onClick={openCreate}
					/>
				}>
				<Plus className='size-5' />
			</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Backdrop className='fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0' />
				<Drawer.Viewport className='fixed inset-0 z-50 flex items-end'>
					<Drawer.Popup className='bg-drawer-background w-full [transform:translateY(var(--drawer-swipe-movement-y))] rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full'>
						<Drawer.Title>
							<div className='flex items-center justify-between'>
								<div>
									<p className='eyebrow items-start'>
										{draft?.id ? 'Редактирование операции' : 'Новая операция'}
									</p>
									<h2 className='text-[22px] font-normal tracking-[-.04em]'>
										{draft?.id ? 'Редактировать транзакцию' : 'Добавить транзакцию'}
									</h2>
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
							<DrawerForm key={`${draft?.id ?? 'new'}-${open}`} draft={draft} close={close} />
						</Drawer.Content>
					</Drawer.Popup>
				</Drawer.Viewport>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
