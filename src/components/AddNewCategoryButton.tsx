'use client';

import { usePathname } from 'next/navigation';
import { ChevronRight, Plus } from 'lucide-react';
import { useTransactionDrawer } from '@/context/TransactionDrawerContext';
import Link from 'next/link';

const visibleOn = ['/', '/activity'];

export function AddNewCategoryButton() {
	const pathname = usePathname();
	const { close } = useTransactionDrawer();

	if (!visibleOn.includes(pathname)) return null;

	return (
		<Link
			href='/categories/new'
			onClick={close}
			className='mt-4 flex items-center justify-between gap-[7px] text-[9px] text-[#66768b]'>
			<div className='flex items-center gap-x-2'>
				<span className='border-button/20 text-button flex h-[25px] w-[25px] items-center justify-center rounded-[8px] border border-dashed'>
					<Plus className='size-3' />
				</span>
				<span className='text-[10px]'>Создать свою категорию</span>
			</div>
			<ChevronRight className='size-4' />
		</Link>
	);
}
