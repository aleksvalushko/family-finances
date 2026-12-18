'use client';

import { usePathname } from 'next/navigation';
import { Plus } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Drawer } from '@base-ui/react/drawer';
import { useTransactionDrawer } from '@/context/TransactionDrawerContext';
import { DrawerForm } from '@/components/family/DrawerForm';
import { AppDrawer } from '@/components/AppDrawer';

const visibleOn = ['/', '/activity'];

export function AddButton() {
	const pathname = usePathname();
	const { open, draft, openCreate, close } = useTransactionDrawer();

	if (!visibleOn.includes(pathname)) return null;

	return (
		<AppDrawer
			open={open}
			onCloseAction={close}
			eyebrow={draft?.id ? 'Редактирование операции' : 'Новая операция'}
			title={draft?.id ? 'Редактировать транзакцию' : 'Добавить транзакцию'}
			contentScroll={false}
			trigger={
				<Drawer.Trigger
					render={
						<Button
							aria-label='Добавить'
							size='icon'
							className='ring-background tablet:right-8 tablet:bottom-4 shadow-button fixed right-[45%] bottom-[calc(3.5rem+28px)] z-30 h-[48px] w-[48px] rounded-full ring-[5px] outline-none'
							onClick={openCreate}
						/>
					}>
					<Plus className='size-5' />
				</Drawer.Trigger>
			}>
			<DrawerForm key={`${draft?.id ?? 'new'}-${open}`} draft={draft} close={close} />
		</AppDrawer>
	);
}
