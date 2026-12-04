import { LIMIT_TONE } from '@/types';

export const ratio = (limit: number, spent: number) => (limit > 0 ? spent / limit : 0);
export const width = (limit: number, spent: number) => Math.min(ratio(limit, spent), 1) * 100;

export function limitTone(ratio: number): LIMIT_TONE {
	if (ratio >= 1) return 'danger'; // >= 100%
	if (ratio >= 0.8) return 'warn'; // 80–99%
	return 'ok'; // < 80%
}

export const tone = (limit: number, spent: number) => limitTone(ratio(limit, spent));
