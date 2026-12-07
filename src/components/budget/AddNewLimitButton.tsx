'use client';

import { usePathname } from 'next/navigation';
import { Plus } from 'lucide-react';
import { Drawer } from '@base-ui/react/drawer';
import Button from '@/components/ui/Button';
import { BUDGET_LIMIT_TYPE } from '@/types';
import { PERIOD } from '@/lib/period';
import { useLimitsDrawer } from '@/context/LimitsDrawerContext';
import { LimitDrawerForm } from '@/components/budget/LimitDrawerForm';
import { AppDrawer } from '@/components/AppDrawer';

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
		<AppDrawer
			open={open}
			onCloseAction={close}
			eyebrow={isEdit ? 'Редактировать бюджет' : 'Новый бюджет'}
			title={isEdit ? 'Редактировать лимит' : 'Добавить лимит'}
			trigger={
				<Drawer.Trigger
					render={
						<Button
							variant='ghost'
							size='auto'
							aria-label='Добавить'
							className='text-button w-fit pb-1'
							onClick={openCreate}
						/>
					}>
					<span className='flex flex-row items-center gap-2'>
						Добавить лимит <Plus className='size-3' />
					</span>
				</Drawer.Trigger>
			}>
			<LimitDrawerForm
				key={`${draft?.limitId ?? 'new'}-${open}`}
				draft={draft}
				limits={limits}
				period={period}
				close={close}
			/>
		</AppDrawer>
	);
}
