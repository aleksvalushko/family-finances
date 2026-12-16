'use client';

import { CategoryIcon } from '@/lib/category-icons';
import { ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { AppDrawer } from '@/components/AppDrawer';
import { ExportDrawerForm } from '@/components/more/ExportDrawerForm';
import { usePeriodDrawer } from '@/context/PeriodDrawerContext';

type ACTIONS_TYPE = {
	icon: string;
	name: string;
	action?: () => void;
};

export function ActionsList({ signOutAction }: { signOutAction: () => void }) {
	const router = useRouter();
	const { openChoose } = usePeriodDrawer();
	const ACTIONS: ACTIONS_TYPE[] = [
		{
			icon: 'Settings',
			name: 'Настройки приложения',
			action: () => router.push('/settings'),
		},
		{
			icon: 'ArrowDownToLine',
			name: 'Экспорт данных',
			action: openChoose,
		},
		{
			icon: 'LogOut',
			name: 'Выйти',
			action: signOutAction,
		},
	];
	return (
		<div className='more-card min-h-0 flex-1 justify-start'>
			{ACTIONS.map((action) => {
				const isLogoutButton = action.icon === 'LogOut';
				return (
					<Button
						key={`${action.icon}_${action.name}`}
						variant='ghost'
						className='flex w-full items-center justify-between rounded-none border-b p-[8px_14px] last:border-b-0'
						onClick={action.action}>
						<div className='flex items-center justify-between gap-2'>
							<span
								className={`flex h-[41px] w-[41px] items-center justify-center rounded-[10px] ${isLogoutButton ? 'bg-danger/50 text-danger' : 'bg-surface-2 text-muted-fg'}`}>
								<CategoryIcon name={action.icon} className='size-5' />
							</span>
							<span className={`text-[13px] font-medium ${isLogoutButton ? 'text-danger' : ''}`}>
								{action?.name}
							</span>
						</div>
						{!isLogoutButton && <ChevronRight className='text-muted-fg size-4' />}
					</Button>
				);
			})}
		</div>
	);
}


export function ExportDataDrawer() {
	const { open, close } = usePeriodDrawer();
	return (
		<AppDrawer open={open} onCloseAction={close} eyebrow='Отчет' title='Экспорт данных'>
			<ExportDrawerForm key={String(open)} closeAction={close} />
		</AppDrawer>
	);
}
