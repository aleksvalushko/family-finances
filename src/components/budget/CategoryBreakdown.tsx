'use client';

import { formatMoneyNumber } from '@/lib/money';
import { BREAKDOWN_ITEM, CURRENCY } from '@/types';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

type PROPS = { items: BREAKDOWN_ITEM[]; currency: CURRENCY };

export function CategoryBreakdown({ items, currency }: PROPS) {
	const [openId, setOpenId] = useState<string | null>(null);

	return (
		<ul className='min-h-0 flex-1 overflow-y-auto overflow-hidden'>
			{items.map((item) => {
				const open = openId === item.id;

				return (
					<li key={item.id} className='border-input-border border-b last:border-b-0'>
						<button
							type='button'
							aria-expanded={open}
							onClick={() => setOpenId(open ? null : item.id)}
							className='flex h-12 w-full items-center justify-between'>
							<div className='flex items-center gap-4'>
								<div
									className='h-[7px] w-[7px] rounded'
									style={{ backgroundColor: item.color }}></div>
								<span className='text-[13px] font-bold'>{item.name}</span>
							</div>
							<div className='flex items-center gap-4'>
								<div className='flex items-center gap-1 text-[13px]'>
									<span>{formatMoneyNumber(item.value)}</span>
									<span>{currency}</span>
								</div>
								<span className='text-muted-fg text-[10px]'>{item.percent}%</span>
								<ChevronRight
									className={`text-muted-fg size-4 transition-transform ${open ? 'rotate-90' : ''}`}
								/>
							</div>
						</button>
						{open ? (
							<ul className='pb-2'>
								{item.entries.map((entry, index) => {
									const note = entry.note?.trim();
									return (
										<li
											key={index}
											className='flex items-start justify-between gap-4 py-1.5 pl-7'>
											<span className='text-muted-fg min-w-0 text-[11px]'>
												{note ? note : '—'}
											</span>
											<span className='shrink-0 text-[11px]'>
												{formatMoneyNumber(entry.amount)} {currency}
											</span>
										</li>
									);
								})}
							</ul>
						) : null}
					</li>
				);
			})}
		</ul>
	);
}