'use client';

import { StackPage } from '@/components/pages/StackPage';
import { useFamilyMembers } from '@/context/FamilyMembersContext';

export function ActivityFallback() {
	const members = useFamilyMembers();
	const showFilter = members.length > 1;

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
			<div className='flex flex-col gap-4'>
				<div className='bg-surface-1 border-input-border tablet:max-w-[540px] flex h-[50px] w-full items-center rounded-[14px] border p-[3px]'>
					<div className='h-5 w-[75%] animate-pulse rounded-lg bg-white/10' />
				</div>
				{showFilter ? (
					<div className='bg-tabs tablet:max-w-[540px] flex h-[50px] w-full items-center rounded-[14px] p-[3px]'>
						<div className='h-full flex-1 animate-pulse rounded-[11px] bg-white/10' />
						<div className='h-full flex-1 animate-pulse rounded-[11px] bg-white/5' />
					</div>
				) : null}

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
