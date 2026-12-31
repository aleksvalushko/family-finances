import type { ReactNode } from 'react';
import Button from '@/components/ui/Button';
import { getShortName } from '@/lib/shortName';

export async function FamilyPagesHeader({
	eyebrow,
	title,
	userName,
}: {
	eyebrow?: string;
	title: ReactNode | string;
	userName: string;
}) {
	return (
		<div className='flex w-full items-center justify-between'>
			<div className='flex flex-col justify-start'>
				{eyebrow ? <p className='eyebrow items-start'>{eyebrow}</p> : null}
				<h1 className='text-[24px] font-bold tracking-[-.04em]'>{title}</h1>
			</div>
			<Button
				type='button'
				variant='ghost'
				size='icon'
				className='bg-avatar border-brand-border text-foreground relative h-[44px] w-[44px] rounded-full border text-[12px] font-bold'>
				{userName ? getShortName(userName) : '?'}
				<span className='avatar-dot'></span>
			</Button>
		</div>
	);
}
