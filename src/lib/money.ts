const numberFormat = new Intl.NumberFormat('be-BY', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

/** Всегда одинаково на сервере и в браузере */
export function formatMoney(amount: number): string {
	return `${numberFormat.format(amount)} BYN`;
}

/** Только знак валюты для крупных заголовков, как на главной */
export const CURRENCY = 'BYN';

export function formatMoneyNumber(amount: number): string {
	return numberFormat.format(amount);
}
