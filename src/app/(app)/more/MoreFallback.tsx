'use client';

import { MorePage } from '@/components/pages/MorePage';

export function MoreFallback() {
	return (
		<MorePage
			header={
				<div className='flex w-full items-start justify-between'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-28 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-24 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
				</div>
			}
			family={
				<div className='family-card tablet:min-h-[200px] gap-4'>
					<div className='h-[58px] w-[58px] shrink-0 animate-pulse rounded-[17px] bg-white/10' />
					<div className='flex flex-col gap-2'>
						<div className='h-2 w-28 animate-pulse rounded bg-white/10' />
						<div className='h-5 w-40 animate-pulse rounded-lg bg-white/20' />
						<div className='h-3 w-32 animate-pulse rounded bg-white/10' />
					</div>
				</div>
			}
			members={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<div className='mt-2 flex w-full shrink-0 flex-col gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-6 w-48 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='more-card tablet:justify-start min-h-0 flex-1 overflow-hidden'>
						{[0, 1].map((row) => (
							<div key={row} className='flex w-full items-center justify-between p-[11px_14px]'>
								<div className='flex items-center gap-2'>
									<div className='h-[41px] w-[41px] animate-pulse rounded-[12px] bg-white/10' />
									<div className='flex flex-col gap-2'>
										<div className='h-3 w-28 animate-pulse rounded bg-white/20' />
										<div className='h-2 w-20 animate-pulse rounded bg-white/10' />
									</div>
								</div>
								<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
							</div>
						))}
						<div className='bg-surface-3 flex w-full items-center justify-between border-t p-[11px_14px]'>
							<div className='flex flex-col gap-2'>
								<div className='h-2 w-24 animate-pulse rounded bg-white/10' />
								<div className='h-4 w-28 animate-pulse rounded bg-white/20' />
							</div>
							<div className='h-9 w-20 animate-pulse rounded-[12px] bg-white/10' />
						</div>
					</div>
				</div>
			}
			actions={
				<div className='flex h-full min-h-0 flex-col gap-2'>
					<div className='m-[10px_0_0] h-3 w-20 animate-pulse rounded bg-white/10' />
					<div className='more-card min-h-0 flex-1 justify-start overflow-hidden'>
						{[0, 1].map((row) => (
							<div
								key={row}
								className='flex h-[52px] w-full items-center justify-between border-b p-[8px_14px] last:border-b-0'>
								<div className='flex items-center gap-2'>
									<div className='h-[41px] w-[41px] animate-pulse rounded-[10px] bg-white/10' />
									<div className='h-3 w-36 animate-pulse rounded bg-white/20' />
								</div>
								<div className='h-4 w-4 animate-pulse rounded bg-white/10' />
							</div>
						))}
					</div>
				</div>
			}
		/>
	);
}
