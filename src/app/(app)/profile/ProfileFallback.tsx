'use client';

import { StackPage } from '@/components/pages/StackPage';

export function ProfileFallback() {
	return (
		<StackPage
			header={
				<div className='flex items-end justify-between'>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
					<div className='flex flex-col items-center gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-28 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='w-[44px]' />
				</div>
			}>
			<div className='tablet:grid tablet:grid-cols-[minmax(240px,35fr)_65fr] tablet:items-start flex flex-col gap-6'>
				<div className='profile-card'>
					<div className='h-[78px] w-[78px] animate-pulse rounded-[25px] bg-white/10' />
					<div className='mt-4 h-6 w-32 animate-pulse rounded-lg bg-white/20' />
					<div className='mt-2 h-3 w-40 animate-pulse rounded bg-white/10' />
					<div className='mt-3 h-6 w-28 animate-pulse rounded-full bg-white/10' />
				</div>

				<div className='flex flex-col gap-3'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-6 w-40 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='profile-form gap-y-[15px]'>
						{[0, 1].map((row) => (
							<div key={row} className='flex flex-col gap-2'>
								<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
								<div className='h-[51px] w-full animate-pulse rounded-[14px] bg-white/10' />
								<div className='h-2 w-48 animate-pulse rounded bg-white/10' />
							</div>
						))}
					</div>
				</div>
			</div>

			<div className='mt-[23px] flex flex-col gap-2'>
				<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
				<div className='h-6 w-40 animate-pulse rounded-lg bg-white/20' />
			</div>
			<div className='profile-form mt-2 flex flex-row items-center justify-between gap-2 p-[12px_14px]'>
				<div className='flex flex-row items-center gap-2'>
					<div className='h-[45px] w-[45px] animate-pulse rounded-[12px] bg-white/10' />
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-28 animate-pulse rounded bg-white/20' />
						<div className='h-2 w-36 animate-pulse rounded bg-white/10' />
					</div>
				</div>
				<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
			</div>

			<div className='tablet:justify-end mt-[23px] flex justify-center'>
				<div className='tablet:w-[50%] w-full'>
					<div className='h-12 w-full animate-pulse rounded-[14px] bg-white/10' />
					<div className='mx-auto mt-[11px] h-2 w-56 animate-pulse rounded bg-white/10' />
				</div>
			</div>
		</StackPage>
	);
}
