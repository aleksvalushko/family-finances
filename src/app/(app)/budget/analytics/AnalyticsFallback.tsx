'use client';

export function AnalyticsFallback() {
	return (
		<main className='flex flex-col gap-4 px-4' aria-busy='true' aria-label='Загрузка'>
			{/* как FamilyPagesHeader */}
			<div className='flex w-full items-end justify-between'>
				<div className='h-10 w-10 animate-pulse rounded-full bg-white/10' />
				<div className='h-8 w-35 animate-pulse rounded-lg bg-white/20' />
				<div className='h-10 w-10 animate-pulse rounded-full bg-transparent' />
			</div>

			{/* как PeriodHeader */}
			<div className='border-input-border bg-surface-1 flex h-[52px] items-center justify-between rounded-[15px] border px-3'>
				<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
				<div className='flex flex-col items-center gap-1'>
					<div className='h-4 w-28 animate-pulse rounded bg-white/20' />
					<div className='h-2 w-12 animate-pulse rounded bg-white/10' />
				</div>
				<div className='h-5 w-5 animate-pulse rounded bg-white/10' />
			</div>

			{/* как блок Donut */}
			<div className='chart-card h-[291px]'>
				<div className='h-55 w-55 animate-pulse rounded-full bg-white/10' />
				<div className='flex items-center gap-2'>
					<div className='difference-pill mt-2 h-5 w-15 animate-pulse bg-white/10'></div>
					<div className='difference-pill mt-2 h-3 w-50 animate-pulse bg-white/10'></div>
				</div>
			</div>

			<div className='flex w-full items-end justify-between'>
				<div className='flex flex-col justify-start gap-1'>
					<div className='h-5 w-20 animate-pulse rounded-lg bg-white/10'></div>
					<div className='h-8 w-40 animate-pulse rounded-lg bg-white/20'></div>
				</div>
			</div>

			{/* как список трат по категориям */}
			<ul className='legend-card w-full'>
				{[0, 1, 2].map((row) => (
					<li
						key={row}
						className='border-input-border flex h-[48px] items-center justify-between border-b'>
						<div className='flex items-center gap-4'>
							<div className='h-2 w-2 animate-pulse rounded-full bg-white/10'></div>
							<div className='h-5 w-20 animate-pulse rounded bg-white/20'></div>
						</div>
						<div className='flex items-center gap-8'>
							<div className='h-5 w-20 animate-pulse rounded bg-white/20'></div>
							<div className='h-3 w-7 animate-pulse rounded-full bg-white/10'></div>
						</div>
					</li>
				))}
			</ul>
		</main>
	);
}
