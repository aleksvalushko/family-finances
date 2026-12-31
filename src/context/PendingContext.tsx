'use client';

//TODO пока больше не используется, но пока не удаляю, на всякий случай

import { createContext, ReactNode, useContext, useTransition } from 'react';
import { Loader2 } from 'lucide-react';

const PendingContext = createContext<((action: () => Promise<void>) => void) | null>(null);

export function PendingProvider({ children }: { children: ReactNode }) {
	const [isPending, startTransition] = useTransition();

	function run(action: () => Promise<void>) {
		startTransition(async () => {
			await action();
		});
	}

	return (
		<PendingContext.Provider value={run}>
			{children}
			{isPending && (
				<div className='bg-background/70 fixed inset-0 z-50 grid place-items-center'>
					<Loader2 className='text-button size-8 animate-spin' />
				</div>
			)}
		</PendingContext.Provider>
	);
}

export function usePending() {
	const run = useContext(PendingContext);
	if (!run) throw new Error('PendingProvider отсутствует');
	return run;
}
