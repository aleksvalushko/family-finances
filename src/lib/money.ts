import { CURRENCY_CODE, DEFAULT_CURRENCY } from '@/constants';

const GROUP = '\u00A0';

export function formatMoneyNumber(amount: number): string {
	const negative = amount < 0;
	const [int, frac] = Math.abs(amount).toFixed(2).split('.');
	const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, GROUP);
	return `${negative ? '-' : ''}${grouped},${frac}`;
}

export function formatMoney(amount: number, currency: CURRENCY_CODE = DEFAULT_CURRENCY): string {
	return `${formatMoneyNumber(amount)} ${currency}`;
}

export const CURRENCY = DEFAULT_CURRENCY;
