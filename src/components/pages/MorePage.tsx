import { PageChrome } from '@/components/pages/PageChrome';
import { ReactNode } from 'react';

type Props = {
	header: ReactNode;
	family: ReactNode;
	members: ReactNode;
	actions: ReactNode;
};

export function MorePage({ header, family, members, actions }: Props) {
	return (
		<PageChrome>
			<header className='shrink-0 pb-4'>{header}</header>

			{/* mobile: family → members → actions */}
			<div className='tablet:hidden -mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='flex flex-col gap-4 px-3 pb-4'>
					{family}
					{members}
					{actions}
				</div>
			</div>

			{/* tablet: left = family + actions, right = members */}
			<div className='tablet:grid hidden min-h-0 flex-1 grid-cols-[minmax(280px,35fr)_65fr] gap-6 pb-4'>
				<div className='flex h-full min-h-0 flex-col gap-4 overflow-hidden'>
					{family}
					<div className='flex min-h-0 flex-1 flex-col'>{actions}</div>
				</div>
				<div className='flex h-full min-h-0 flex-col overflow-hidden'>{members}</div>
			</div>
		</PageChrome>
	);
}
