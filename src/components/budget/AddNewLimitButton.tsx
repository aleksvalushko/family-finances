'use client';

import { usePathname } from 'next/navigation';
import { Plus, X } from 'lucide-react';
import { Drawer } from '@base-ui/react/drawer';
import Button from '@/components/ui/Button';
import { BUDGET_LIMIT_TYPE } from '@/types';
import { PERIOD } from '@/lib/period';
import { useLimitsDrawer } from '@/context/LimitsDrawerContext';
import { LimitDrawerForm } from '@/components/budget/LimitDrawerForm';

const visibleOn = ['/budget'];

export function AddNewLimitButton({
	limits,
	period,
}: {
	limits: BUDGET_LIMIT_TYPE[];
	period: PERIOD;
}) {
	const pathname = usePathname();
	const { open, draft, openCreate, close } = useLimitsDrawer();
	const isEdit = draft?.limitId != null;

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
						className='text-button flex w-fit flex-row items-end bg-transparent pb-1 shadow-none'
						onClick={openCreate}
					/>
				}>
				<span className='flex flex-row items-start gap-2'>
					Добавить лимит <Plus className='size-4' />
				</span>
			</Drawer.Trigger>
			<Drawer.Portal>
				<Drawer.Backdrop className='fixed inset-0 z-40 bg-black/60 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0' />
				<Drawer.Viewport className='fixed inset-0 z-50 flex items-end'>
					<Drawer.Popup className='bg-drawer-background w-full [transform:translateY(var(--drawer-swipe-movement-y))] rounded-t-3xl p-4 pb-[max(1rem,env(safe-area-inset-bottom,0px))] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full'>
						<Drawer.Title>
							<div className='flex items-center justify-between'>
								<div>
									<p className='eyebrow items-start'>
										{isEdit ? 'Редактировать бюджет' : 'Новый бюджет'}
									</p>
									<h2 className='text-[22px] font-normal tracking-[-.04em]'>
										{isEdit ? 'Редактировать лимит' : 'Добавить лимит'}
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
							<LimitDrawerForm
								key={`${draft?.limitId ?? 'new'}-${open}`}
								draft={draft}
								limits={limits}
								period={period}
								close={close}
							/>
						</Drawer.Content>
					</Drawer.Popup>
				</Drawer.Viewport>
			</Drawer.Portal>
		</Drawer.Root>
	);
}
