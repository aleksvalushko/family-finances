'use client';

export function ActivityFallback() {
	return (
		<main className='flex flex-col gap-4 px-4' aria-busy='true' aria-label='Загрузка'>
			{/* как FamilyPagesHeader */}
			<div className='flex w-full items-start justify-between'>
				<div className='flex flex-col gap-2'>
					<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
					<div className='h-7 w-40 animate-pulse rounded-lg bg-white/10' />
				</div>
				<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
			</div>

			{/* как PeriodHeader */}
			<div className='border-input-border flex h-[52px] items-center justify-between rounded-[15px] border bg-[#0d1928] px-3'>
				<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
				<div className='flex flex-col items-center gap-1'>
					<div className='h-4 w-28 animate-pulse rounded bg-white/10' />
					<div className='h-2 w-12 animate-pulse rounded bg-white/10' />
				</div>
				<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
			</div>

			{/* как 2 группы списка */}
			<div className='flex flex-col gap-4'>
				{[0, 1].map((group) => (
					<div key={group} className='flex flex-col gap-1'>
						<div className='flex justify-between'>
							<div className='h-3 w-20 animate-pulse rounded bg-white/10' />
							<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
						</div>
						<div className='create-card flex flex-col gap-3 p-4'>
							{[0, 1, 2].map((row) => (
								<div key={row} className='flex items-center gap-3'>
									<div className='h-10 w-10 shrink-0 animate-pulse rounded-[12px] bg-white/10' />
									<div className='flex min-w-0 flex-1 flex-col gap-2'>
										<div className='h-3 w-28 animate-pulse rounded bg-white/10' />
										<div className='h-2 w-20 animate-pulse rounded bg-white/10' />
									</div>
									<div className='h-3 w-14 animate-pulse rounded bg-white/10' />
								</div>
							))}
						</div>
					</div>
				))}
			</div>
		</main>
	);
}
