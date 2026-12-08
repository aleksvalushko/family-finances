'use client';

import { StackPage } from '@/components/pages/StackPage';

export function BudgetFallback() {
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
			{/* как PeriodAnalytics */}
			<div className='analytics-button tablet:w-[540px] h-[70px]'>
				<div className='flex w-full flex-row items-center gap-4'>
					<div className='analytics-icon animate-pulse'></div>
					<div className='flex flex-col items-start gap-1'>
						<div className='h-2 w-12 animate-pulse rounded bg-white/10' />
						<div className='h-4 w-28 animate-pulse rounded bg-white/20' />
					</div>
				</div>
				<div className='h-5 w-5 animate-pulse bg-white/10' />
			</div>

			{/* как блок с AddNewLimitButton */}
			<div className='flex h-[52px] w-full items-end justify-between'>
				<div className='flex flex-col justify-start gap-1'>
					<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
					<div className='h-7 w-40 animate-pulse rounded-lg bg-white/20' />
				</div>
				<div className='h-4 w-28 animate-pulse rounded bg-white/10' />
			</div>

			{/* как LimitCard x 2 */}
			<div className='tablet:grid tablet:grid-cols-2 tablet:gap-4 flex flex-col gap-4'>
				{[0, 1].map((row) => (
					<div
						key={row}
						className='border-input-border bg-surface-1 h-[112px] rounded-[15px] border p-3'>
						<div className='flex items-center gap-2'>
							<div className='h-10 w-10 animate-pulse rounded-lg bg-white/10' />
							<div className='flex flex-col gap-1'>
								<div className='h-3 w-24 animate-pulse rounded bg-white/20' />
								<div className='h-3 w-40 animate-pulse rounded-lg bg-white/10' />
							</div>
							<span className='ml-auto flex gap-1 text-[12px] font-bold'>
								<div className='h-3 w-10 animate-pulse rounded bg-white/20' />
							</span>
						</div>
						<div className='mt-3'>
							<div className='h-3 w-full animate-pulse rounded bg-white/10' />

							<div className='text-muted-fg mt-2 flex items-center justify-between text-[10px]'>
								<div className='h-3 w-10 animate-pulse rounded bg-white/10' />
								<div className='h-3 w-10 animate-pulse rounded-lg bg-white/10' />
							</div>
						</div>
					</div>
				))}
			</div>
		</StackPage>
	);
}
