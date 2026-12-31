'use client';

import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/Popover';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale/ru';
import { Calendar } from '@/components/ui/Calendar';
import { useState } from 'react';

export function DateField({
	label,
	createdAt,
	setCreatedAtAction,
}: {
	label?: string;
	createdAt: Date;
	setCreatedAtAction?: (value: Date) => void;
}) {
	const [open, setOpen] = useState(false);

	function withDay(base: Date, day: Date) {
		const next = new Date(base);
		next.setFullYear(day.getFullYear(), day.getMonth(), day.getDate());
		return next;
	}

	return (
		<div>
			<span className='text-label mb-[5px] block text-[11px] font-bold tracking-[.05em]'>
				{label}
			</span>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger
					type='button'
					className='bg-input input flex h-[51px] w-full items-center rounded-[14px] border px-2 text-left text-[13px]'>
					{format(createdAt, 'd MMMM yyyy', { locale: ru })}
				</PopoverTrigger>
				<PopoverContent
					align='start'
					side='top'
					sideOffset={8}
					className='border-input-border bg-drawer-background w-auto p-2'>
					<Calendar
						mode='single'
						locale={ru}
						weekStartsOn={1}
						selected={createdAt}
						defaultMonth={createdAt}
						showOutsideDays={false}
						onSelect={(day) => {
							if (!day) return;
							setCreatedAtAction?.(withDay(createdAt, day));
							setOpen(false);
						}}
						className='bg-transparent p-0'
					/>
				</PopoverContent>
			</Popover>
		</div>
	);
}
