export { cn } from 'cn';

export const formatDateTitle = (dateStr: Date): string => {
	return new Intl.DateTimeFormat('ru-RU', {
		day: 'numeric',
		month: 'long',
	})
		.formatToParts(dateStr)
		.filter((part) => part.type === 'month' || part.type === 'day')
		.map((part) => part.value)
		.join(' ');
};

export function pressAmountKey({
	key,
	raw,
	setRaw,
	setAmount,
}: {
	key: string;
	raw: string;
	setRaw: (value: string) => void;
	setAmount: (value: number) => void;
}) {
	if (key === 'back') {
		const next = raw.slice(0, -1);
		const value = next === '' ? '0' : next;
		setRaw(value);
		setAmount(Number(value.replace(',', '.')) || 0);
		return;
	}

	if (key === ',') {
		if (raw.includes(',')) return;
		setRaw(`${raw},`);
		return;
	}

	const [whole, fraction = ''] = raw.split(',');
	if (raw.includes(',') ? fraction.length >= 2 : whole.length >= 7) return;

	const next = raw === '0' ? key : raw + key;
	setRaw(next);
	setAmount(Number(next.replace(',', '.')) || 0);
}
