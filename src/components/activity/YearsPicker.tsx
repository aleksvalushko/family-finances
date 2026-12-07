'use client';

import Button from '@/components/ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type PROPS = {
	label: string;
	onChangeYearAction: (delta: -1 | 1) => void;
};

export function YearsPicker({ label, onChangeYearAction }: PROPS) {
	return (
		<div className='flex flex-row items-center justify-between'>
			<Button
				type='button'
				variant='ghost'
				size='icon'
				className='text-muted-fg w-[44px]'
				onClick={() => onChangeYearAction(-1)}>
				<ChevronLeft className='size-5' />
			</Button>
			<span>{label}</span>
			<Button
				type='button'
				variant='ghost'
				size='icon'
				className='text-muted-fg w-[44px]'
				onClick={() => onChangeYearAction(1)}>
				<ChevronRight className='size-5' />
			</Button>
		</div>
	);
}
