'use client';

import { StackPage } from '@/components/pages/StackPage';

export function ActivityFallback() {
	return (
		<StackPage
			header={
				<div className='flex flex-col gap-4'>
					{/* как FamilyPagesHeader */}
					<div className='flex w-full items-start justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
							<div className='h-7 w-40 animate-pulse rounded-lg bg-white/20' />
						</div>
						<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
					</div>
					{/* как PeriodHeader */}
					<div className='border-input-border bg-surface-1 tablet:w-[350px] flex h-[52px] items-center justify-between rounded-[15px] border px-3'>
						<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
						<div className='flex flex-col items-center gap-1'>
							<div className='h-4 w-28 animate-pulse rounded bg-white/20' />
							<div className='h-2 w-12 animate-pulse rounded bg-white/10' />
						</div>
						<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
					</div>
				</div>
			}>
			{/* как 2 группы списка */}
			<ul className='tablet:grid tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-3 flex flex-col gap-4'>
				{[0, 1].map((group) => (
					<li key={group} className='flex flex-col gap-1'>
						<div className='flex justify-between'>
							<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
							<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
						</div>
						<ul className='create-card mt-1 flex w-full flex-col gap-y-2 overflow-hidden p-0'>
							{[0, 1, 2].map((row) => (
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
					</li>
				))}
			</ul>
		</StackPage>
	);
}
