'use client';

import { useOptimisticPillow } from '@/context/OptimisticPillowContext';
import { useOptimisticTransactions } from '@/context/OptimisticTransactionsContext';

export function MutationError() {
	const pillow = useOptimisticPillow();
	const transactions = useOptimisticTransactions();
	const message = pillow.error || transactions.error;

	if (!message) return null;

	return (
		<button
			type='button'
			className='text-danger mx-4 mb-2 text-left text-sm'
			onClick={() => {
				pillow.setError('');
				transactions.setError('');
			}}>
			{message}
		</button>
	);
}
