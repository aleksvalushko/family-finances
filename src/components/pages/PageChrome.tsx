import { ReactNode } from 'react';

export function PageChrome({ children }: { children: ReactNode }) {
	return (
		<main className='tablet:px-8 mx-auto flex min-h-0 w-full max-w-[1300px] flex-1 flex-col overflow-hidden px-4'>
			{children}
		</main>
	);
}
