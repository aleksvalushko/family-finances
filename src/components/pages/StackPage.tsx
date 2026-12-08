import { PageChrome } from '@/components/pages/PageChrome';
import { ReactNode } from 'react';

type Props = { header: ReactNode; children: ReactNode };

export function StackPage({ header, children }: Props) {
	return (
		<PageChrome>
			<header className='shrink-0 pb-4'>{header}</header>
			<div className='-mx-3 min-h-0 flex-1 overflow-y-auto'>
				<div className='tablet:px-4 flex flex-col gap-4 px-3 pb-4'>{children}</div>
			</div>
		</PageChrome>
	);
}
