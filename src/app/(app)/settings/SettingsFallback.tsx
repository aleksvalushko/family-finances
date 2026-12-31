'use client';

import { StackPage } from '@/components/pages/StackPage';

export function SettingsFallback() {
	return (
		<StackPage
			header={
				<div className='flex items-end justify-between'>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
					<div className='flex flex-col items-center gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-32 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='w-[44px]' />
				</div>
			}>
			<div className='settings-intro w-full gap-2'>
				<div className='h-[48px] w-[48px] shrink-0 animate-pulse rounded-[12px] bg-white/10' />
				<div className='flex flex-col gap-2'>
					<div className='h-4 w-40 animate-pulse rounded bg-white/20' />
					<div className='h-2 w-56 animate-pulse rounded bg-white/10' />
				</div>
			</div>

			<div className='settings-card tablet:flex-row tablet:items-center flex flex-col items-start justify-between gap-4'>
				<div className='flex flex-col gap-2'>
					<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
					<div className='h-5 w-40 animate-pulse rounded-lg bg-white/20' />
					<div className='h-2 w-64 animate-pulse rounded bg-white/10' />
				</div>
				<div className='flex items-end gap-4'>
					<div className='mb-1 h-6 w-11 animate-pulse rounded-full bg-white/10' />
					<div className='flex flex-col gap-1'>
						<div className='h-2 w-28 animate-pulse rounded bg-white/10' />
						<div className='h-6 w-[88px] animate-pulse rounded bg-white/10' />
					</div>
				</div>
			</div>

			<div className='tablet:grid tablet:grid-cols-2 tablet:gap-4 flex flex-col'>
				<div className='settings-card'>
					<div className='flex items-end justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
							<div className='h-6 w-36 animate-pulse rounded-lg bg-white/20' />
						</div>
						<div className='h-[45px] w-[45px] animate-pulse rounded-[12px] bg-white/10' />
					</div>
					<div className='mt-3 h-2 w-52 animate-pulse rounded bg-white/10' />
					<div className='mt-4 grid grid-cols-2 gap-2'>
						{[0, 1, 2, 3].map((row) => (
							<div
								key={row}
								className='border-input-border flex h-[59px] items-center gap-2 rounded-[14px] border bg-white/5 px-3'>
								<div className='h-[31px] w-[31px] animate-pulse rounded-[10px] bg-white/10' />
								<div className='flex flex-col gap-1'>
									<div className='h-3 w-10 animate-pulse rounded bg-white/20' />
									<div className='h-2 w-16 animate-pulse rounded bg-white/10' />
								</div>
							</div>
						))}
					</div>
				</div>

				<div className='settings-card'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
						<div className='h-6 w-40 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='mt-3 h-2 w-56 animate-pulse rounded bg-white/10' />
					<div className='mt-4 flex flex-col gap-2'>
						{[0, 1, 2].map((row) => (
							<div
								key={row}
								className='border-input-border flex h-[59px] items-center justify-between rounded-[14px] border bg-white/5 px-3'>
								<div className='flex flex-col gap-1'>
									<div className='h-3 w-24 animate-pulse rounded bg-white/20' />
									<div className='h-2 w-40 animate-pulse rounded bg-white/10' />
								</div>
								<div className='h-4 w-4 animate-pulse rounded bg-white/10' />
							</div>
						))}
					</div>
				</div>
			</div>

			<div className='tablet:justify-end mt-[23px] flex justify-center'>
				<div className='tablet:w-[50%] h-12 w-full animate-pulse rounded-[14px] bg-white/10' />
			</div>
		</StackPage>
	);
}
