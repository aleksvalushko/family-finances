import { ReactNode } from 'react';

type Props = {
	header: ReactNode;
	children: ReactNode;
	side?: ReactNode;
};

export function PageShell({ header, side, children }: Props) {
	return (
		<main className='tablet:px-8 mx-auto flex min-h-0 w-full max-w-[1300px] flex-1 flex-col overflow-hidden px-4'>
			<header className='shrink-0 pb-4'>{header}</header>

			{!side ? (
				<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
					<div className='tablet:px-4 flex flex-col gap-4 px-3 pb-4'>{children}</div>
				</div>
			) : (
				<>
					<div className='tablet:hidden -mx-3 min-h-0 flex-1 overflow-y-auto'>
						<div className='flex flex-col gap-4 px-3 pb-4'>
							{side}
							{children}
						</div>
					</div>

					<div className='tablet:grid hidden min-h-0 flex-1 grid-cols-[minmax(280px,35fr)_65fr] gap-6 pb-4'>
						<div className='flex min-h-0 flex-col'>{side}</div>
						<div className='flex h-full min-h-0 flex-col'>
							<div className='flex h-full min-h-0 flex-1 flex-col overflow-hidden'>{children}</div>
						</div>
					</div>
				</>
			)}
		</main>
	);
}
