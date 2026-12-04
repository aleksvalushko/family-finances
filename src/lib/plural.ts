export function plural(count: number, forms: [one: string, few: string, many: string]) {
	const n = Math.abs(count) % 100;
	const n1 = n % 10;

	if (n > 10 && n < 20) return forms[2];
	if (n1 === 1) return forms[0];
	if (n1 >= 2 && n1 <= 4) return forms[1];
	return forms[2];
}

export function pluralLabel(count: number, forms: [one: string, few: string, many: string]) {
	return `${count} ${plural(count, forms)}`;
}
