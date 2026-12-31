'use client';

import { SplitPage } from '@/components/pages/SplitPage';

export function CategoriesNewFallback() {
	return (
		<SplitPage
			header={
				<div className='flex items-end justify-between'>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
					<div className='flex flex-col items-center gap-2'>
						<div className='h-3 w-20 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-44 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='h-[44px] w-[44px]' />
				</div>
			}
			left={
				<div className='category-preview-card tablet:mt-0 tablet:h-full tablet:flex-1 tablet:justify-center'>
					<div className='mb-3 h-3 w-24 animate-pulse self-start rounded bg-white/10' />
					<div className='h-[72px] w-[72px] animate-pulse rounded-[23px] bg-white/10' />
					<div className='mt-4 h-5 w-40 animate-pulse rounded-lg bg-white/20' />
					<div className='mt-2 h-3 w-48 animate-pulse rounded bg-white/10' />
				</div>
			}
			right={
				<div className='flex h-full min-h-0 flex-col'>
					<div className='flex shrink-0 flex-col gap-2'>
						<div className='h-3 w-32 animate-pulse rounded bg-white/10' />
						<div className='h-[51px] w-full animate-pulse rounded-[14px] bg-white/10' />
					</div>

					<div className='bg-tabs mt-[15px] flex h-[50px] w-full shrink-0 items-center gap-2 rounded-[14px] p-1'>
						<div className='h-full flex-1 animate-pulse rounded-[12px] bg-white/10' />
						<div className='h-full flex-1 animate-pulse rounded-[12px] bg-white/5' />
					</div>

					<div className='m-[24px_2px_11px] flex shrink-0 items-end justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
							<div className='h-5 w-36 animate-pulse rounded-lg bg-white/20' />
						</div>
						<div className='h-3 w-28 animate-pulse rounded bg-white/10' />
					</div>

					<div className='icon-picker min-h-0 flex-1 overflow-hidden'>
						{Array.from({ length: 12 }).map((_, index) => (
							<div key={index} className='h-[72px] animate-pulse rounded-[15px] bg-white/10' />
						))}
					</div>

					<div className='mt-4 shrink-0'>
						<div className='h-12 w-full animate-pulse rounded-[14px] bg-white/10' />
						<div className='mx-auto mt-[10px] h-2 w-56 animate-pulse rounded bg-white/10' />
					</div>
				</div>
			}
		/>
	);
}
