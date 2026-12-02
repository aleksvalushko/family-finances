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
				className='w-[44px] bg-transparent p-0 text-[#78879b] shadow-none'
				onClick={() => onChangeYearAction(-1)}>
				<ChevronLeft className='size-5' />
			</Button>
			<span>{label}</span>
			<Button
				type='button'
				className='w-[44px] bg-transparent p-0 text-[#78879b] shadow-none'
				onClick={() => onChangeYearAction(1)}>
				<ChevronRight className='size-5' />
			</Button>
		</div>
	);
}
