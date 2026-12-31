'use client';

import { SplitPage } from '@/components/pages/SplitPage';
import { useFamilyMembers } from '@/context/FamilyMembersContext';

export function HomeFallback() {
	const members = useFamilyMembers();
	const showPeople = members.length > 1;
	const peopleRows = showPeople ? members.length : 0;

	return (
		<SplitPage
			header={
				<div className='flex w-full items-center justify-between'>
					<div className='flex flex-col gap-2'>
						<div className='h-3 w-24 animate-pulse rounded bg-white/10' />
						<div className='h-7 w-48 animate-pulse rounded-lg bg-white/20' />
					</div>
					<div className='h-11 w-11 animate-pulse rounded-full bg-white/10' />
				</div>
			}
			left={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<div className='balance-card tablet:flex-1 tablet:justify-center justify-between'>
						<div className='p-[1.56rem_1.5rem_0]'>
							<div className='border-input-border flex flex-col border-b pb-3'>
								<div className='mb-[5px] h-3 w-28 animate-pulse rounded bg-white/10' />
								<div className='h-12 w-44 animate-pulse rounded-lg bg-white/20' />
							</div>
						</div>
						<div className='mt-[23px] p-[1.125rem_1.5rem_0]'>
							<div className='border-input-border flex flex-row flex-wrap gap-4 border-b pb-4'>
								<div className='flex flex-col gap-2'>
									<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
									<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
								</div>
								<div className='flex flex-col gap-2'>
									<div className='h-3 w-16 animate-pulse rounded bg-white/10' />
									<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
								</div>
							</div>
						</div>
						<div className='flex flex-row items-center justify-between gap-4 p-[0.75rem_1.5rem]'>
							<div className='flex flex-row items-center gap-2'>
								<div className='h-[36px] w-[36px] animate-pulse rounded-[12px] bg-white/10' />
								<div className='h-3 w-16 animate-pulse rounded bg-white/20' />
							</div>
							<div className='flex flex-row items-center gap-2'>
								<div className='h-3 w-20 animate-pulse rounded bg-white/20' />
								<div className='h-4 w-4 animate-pulse rounded bg-white/10' />
							</div>
						</div>
					</div>

					{showPeople ? (
						<div className='flex shrink-0 flex-col gap-4'>
							<div className='flex flex-col gap-2'>
								<div className='h-3 w-20 animate-pulse rounded bg-white/10' />
								<div className='h-6 w-44 animate-pulse rounded-lg bg-white/20' />
							</div>
							<ul className='create-card w-full overflow-hidden p-0'>
								{Array.from({ length: peopleRows }).map((_, row) => (
									<li
										key={row}
										className='border-input-border flex flex-col gap-2 border-b px-[14px] py-[12px] last:border-b-0'>
										<div className='flex items-center gap-2'>
											<div className='h-[41px] w-[41px] shrink-0 animate-pulse rounded-[12px] bg-white/10' />
											<div className='flex min-w-0 flex-1 flex-col gap-2'>
												<div className='h-3 w-28 animate-pulse rounded bg-white/20' />
												<div className='h-2 w-16 animate-pulse rounded bg-white/10' />
											</div>
											<div className='flex flex-col items-end gap-2'>
												<div className='h-3 w-16 animate-pulse rounded bg-white/20' />
												<div className='h-2 w-8 animate-pulse rounded bg-white/10' />
											</div>
										</div>
										<div className='h-[6px] w-full animate-pulse rounded-full bg-white/10' />
									</li>
								))}
							</ul>
						</div>
					) : null}
				</div>
			}
			right={
				<div className='flex h-full min-h-0 flex-col gap-4'>
					<div className='flex w-full items-end justify-between'>
						<div className='flex flex-col gap-2'>
							<div className='h-3 w-20 animate-pulse rounded bg-white/10' />
							<div className='h-6 w-44 animate-pulse rounded-lg bg-white/20' />
						</div>
						<div className='h-4 w-12 animate-pulse rounded bg-white/10' />
					</div>
					<ul className='create-card min-h-0 w-full flex-1 overflow-hidden p-0'>
						{[0, 1, 2, 3, 4].map((row) => (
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
				</div>
			}
		/>
	);
}
