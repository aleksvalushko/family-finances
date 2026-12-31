'use client';

import { StackPage } from '@/components/pages/StackPage';

export function PillowFallback() {
	return (
		<StackPage
			header={
				<div className='flex flex-row gap-4'>
					<div className='h-11 w-11 shrink-0 animate-pulse rounded-full bg-white/10' />
					<div className='flex w-full items-center justify-between'>
						<div className='h-7 w-28 animate-pulse rounded-lg bg-white/20' />
						<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
					</div>
				</div>
			}>
			<div className='balance-card tablet:flex-1 justify-between'>
				<div className='p-[1.56rem_1.5rem_0]'>
					<div className='flex flex-col'>
						<div className='flex flex-row items-center justify-between'>
							<div className='mb-[5px] h-3 w-24 animate-pulse rounded bg-white/10' />
							<div className='h-[36px] w-[36px] shrink-0 animate-pulse rounded-[12px] bg-white/10' />
						</div>
						<div className='h-12 w-48 animate-pulse rounded-lg bg-white/20' />
						<div className='mt-2 h-3 w-64 animate-pulse rounded bg-white/10' />
						<div className='flex w-full flex-row gap-4 py-5'>
							<div className='h-[52px] flex-1 animate-pulse rounded-[15px] bg-white/10' />
							<div className='h-[52px] flex-1 animate-pulse rounded-[15px] bg-white/10' />
						</div>
					</div>
				</div>
			</div>

			<div>
				<div className='h-6 w-44 animate-pulse rounded-lg bg-white/20' />
				<ul className='tablet:grid tablet:grid-cols-2 tablet:gap-4 desktop:grid-cols-3 flex flex-col gap-4'>
					{[0, 1].map((group) => (
						<li key={group}>
							<div className='flex justify-between'>
								<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
								<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
							</div>
							<ul className='create-card mt-1 w-full overflow-hidden p-0'>
								{[0, 1, 2].map((row) => (
									<li
										key={row}
										className='border-input-border flex h-[70px] items-center justify-between border-b px-[10px] py-[14px] last:border-b-0'>
										<div className='flex items-center'>
											<div className='h-[41px] w-[41px] shrink-0 animate-pulse rounded-[10px] bg-white/10' />
											<div className='ml-[12px] flex flex-col gap-2'>
												<div className='h-3 w-28 animate-pulse rounded bg-white/20' />
												<div className='h-2 w-20 animate-pulse rounded bg-white/10' />
											</div>
										</div>
										<div className='flex flex-col items-end gap-2'>
											<div className='h-3 w-16 animate-pulse rounded bg-white/20' />
											<div className='h-2 w-10 animate-pulse rounded bg-white/10' />
										</div>
									</li>
								))}
							</ul>
						</li>
					))}
				</ul>
			</div>
		</StackPage>
	);
}
