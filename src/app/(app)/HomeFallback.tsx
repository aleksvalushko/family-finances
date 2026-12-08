'use client';

import { SplitPage } from '@/components/pages/SplitPage';

export function HomeFallback() {
	return (
		<SplitPage
			header={
				<div className='flex w-full items-start justify-between'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-48 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
				</div>
			}
			left={
				<div className='balance-card tablet:h-full tablet:flex-1 justify-between gap-6'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-28 animate-pulse rounded bg-white/10' />
						<div className='h-10 w-40 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='flex flex-col gap-3'>
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-2'>
								<div className='h-2 w-2 animate-pulse rounded-full bg-white/20' />
								<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
							</div>
							<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
						</div>
						<div className='flex items-center justify-between'>
							<div className='flex items-center gap-2'>
								<div className='h-2 w-2 animate-pulse rounded-full bg-white/20' />
								<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
							</div>
							<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
						</div>
					</div>
				</div>
			}
			right={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<div className='flex w-full items-end justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='h-3 w-20 animate-pulse rounded bg-white/10' />
							<div className='h-6 w-44 animate-pulse rounded-lg bg-white/20' />
						</div>
						<div className='h-4 w-12 animate-pulse rounded bg-white/10' />
					</div>
					<ul className='create-card min-h-0 w-full flex-1 overflow-hidden p-0'>
						{[0, 1, 2, 3, 4].map((row) => (
							<li
								key={row}
								className='flex h-15 items-center gap-3 border-b p-[14px] last:border-b-0'>
								<div className='h-10 w-10 shrink-0 animate-pulse rounded-[12px] bg-white/10' />
								<div className='flex min-w-0 flex-1 flex-col gap-2'>
									<div className='h-3 w-28 animate-pulse rounded bg-white/20' />
									<div className='h-2 w-20 animate-pulse rounded bg-white/10' />
								</div>
								<div className='h-3 w-14 animate-pulse rounded bg-white/10' />
							</li>
						))}
					</ul>
				</div>
			}
		/>
	);
}
