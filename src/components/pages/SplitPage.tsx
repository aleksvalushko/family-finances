import { ReactNode } from 'react';
import { PageChrome } from '@/components/pages/PageChrome';

type Props = {
	header: ReactNode;
	left: ReactNode;
	right: ReactNode;
};

export function SplitPage({ header, left, right }: Props) {
	return (
		<PageChrome>
			<header className='shrink-0 pb-4'>{header}</header>

			<div className='tablet:hidden -mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					{left}
					{right}
				</div>
			</div>

			<div className='tablet:grid hidden min-h-0 flex-1 grid-cols-[minmax(280px,35fr)_65fr] gap-6 pb-4'>
				<div className='flex h-full min-h-0 flex-col overflow-hidden'>{left}</div>
				<div className='flex h-full min-h-0 flex-col overflow-hidden'>{right}</div>
			</div>
		</PageChrome>
	);
}
