'use client';

import { usePathname } from 'next/navigation';
import { usePeriodDrawer } from '@/context/PeriodDrawerContext';
import { ActivityDrawerForm } from '@/components/activity/ActivityDrawerForm';
import { AppDrawer } from '@/components/AppDrawer';

const visibleOn = ['/activity', '/budget', '/budget/analytics'];

export function PeriodButton() {
	const pathname = usePathname();
	const { open, close } = usePeriodDrawer();

	if (!visibleOn.includes(pathname)) return null;

	return (
		<AppDrawer open={open} onCloseAction={close} eyebrow='Отчетный период' title='Выбрать период'>
			<ActivityDrawerForm key={String(open)} closeAction={close} />
		</AppDrawer>
	);
}
