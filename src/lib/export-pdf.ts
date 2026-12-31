import { readFile } from 'node:fs/promises';
import path from 'node:path';
import fontkit from '@pdf-lib/fontkit';
import { PDFDocument, rgb } from 'pdf-lib';
import { periodLabel, PERIOD } from '@/lib/period';
import { TRANSACTION_TYPE } from '@/types';
import { EXPENSE, INCOME } from '@/constants';

function minskFormat(iso: string, date: boolean) {
	return new Intl.DateTimeFormat(
		'ru-RU',
		date
			? { timeZone: 'Europe/Minsk', day: '2-digit', month: '2-digit', year: 'numeric' }
			: { timeZone: 'Europe/Minsk', hour: '2-digit', minute: '2-digit', hour12: false }
	).format(new Date(iso));
}

function money(amount: number) {
	return amount.toFixed(2).replace('.', ',');
}

export async function buildPdf(
	rows: TRANSACTION_TYPE[],
	carryOver: number,
	currency: string,
	period: PERIOD
) {
	const pdf = await PDFDocument.create();
	pdf.registerFontkit(fontkit);

	const fontBytes = await readFile(path.join(process.cwd(), 'public/fonts/Roboto-Regular.ttf'));
	const font = await pdf.embedFont(fontBytes);
	const glyphs = new Set(font.getCharacterSet());
	const drawable = (value: string) =>
		[...value].filter((char) => glyphs.has(char.codePointAt(0) ?? 0)).join('');

	const margin = 40;
	const width = 515;
	const pageWidth = 595.28;
	const pageHeight = 841.89;
	const size = 9;
	const lineHeight = 13;
	const columns = [
		{ title: 'Дата', width: 92 },
		{ title: 'Тип', width: 52 },
		{ title: 'Категория', width: 90 },
		{ title: 'Заметка', width: 181 },
		{ title: 'Сумма', width: 100, align: 'right' as const },
	];

	let page = pdf.addPage([pageWidth, pageHeight]);
	let y = pageHeight - margin;

	function wrap(value: string, maxWidth: number) {
		const words = drawable(value).split(/\s+/).filter(Boolean);
		const lines: string[] = [];
		let current = '';

		for (const word of words) {
			if (font.widthOfTextAtSize(word, size) > maxWidth) {
				if (current) lines.push(current);
				let chunk = '';
				for (const char of word) {
					const next = chunk + char;
					if (font.widthOfTextAtSize(next, size) > maxWidth && chunk) {
						lines.push(chunk);
						chunk = char;
					} else {
						chunk = next;
					}
				}
				current = chunk;
				continue;
			}

			const next = current ? `${current} ${word}` : word;
			if (font.widthOfTextAtSize(next, size) > maxWidth && current) {
				lines.push(current);
				current = word;
			} else {
				current = next;
			}
		}

		if (current) lines.push(current);
		return lines;
	}

	function write(value: string, textSize = 10) {
		const words = drawable(value).split(/\s+/).filter(Boolean);
		const lines: string[] = [];
		let current = '';

		for (const word of words) {
			const next = current ? `${current} ${word}` : word;
			if (font.widthOfTextAtSize(next, textSize) > width && current) {
				lines.push(current);
				current = word;
			} else {
				current = next;
			}
		}
		if (current) lines.push(current);
		if (!lines.length) lines.push('');

		for (const line of lines) {
			if (y < margin + textSize) {
				page = pdf.addPage([pageWidth, pageHeight]);
				y = pageHeight - margin;
			}
			page.drawText(line, { x: margin, y, size: textSize, font, color: rgb(0.1, 0.1, 0.1) });
			y -= textSize + 6;
		}
	}

	function rule(strong: boolean) {
		page.drawLine({
			start: { x: margin, y: y + 3 },
			end: { x: margin + width, y: y + 3 },
			thickness: strong ? 0.8 : 0.3,
			color: rgb(0.75, 0.75, 0.75),
		});
	}

	function drawRow(cells: string[], header = false) {
		const padding = 5;
		const wrapped = cells.map((value, index) =>
			value.split('\n').flatMap((part) => wrap(part, columns[index].width - 8))
		);
		const contentHeight = Math.max(
			lineHeight,
			...wrapped.map((lines) => Math.max(lines.length, 1) * lineHeight)
		);
		const height = contentHeight + padding * 2;

		if (!header && y - height < margin) {
			page = pdf.addPage([pageWidth, pageHeight]);
			y = pageHeight - margin;
			drawRow(
				columns.map((column) => column.title),
				true
			);
		}

		let x = margin;
		wrapped.forEach((lines, index) => {
			const column = columns[index];
			const block = Math.max(lines.length, 1) * lineHeight;
			const offset = (contentHeight - block) / 2;

			lines.forEach((line, lineIndex) => {
				const textWidth = font.widthOfTextAtSize(line, size);
				const textX = column.align === 'right' ? x + column.width - textWidth : x;
				page.drawText(line, {
					x: textX,
					y: y - padding - size - offset - lineIndex * lineHeight,
					size,
					font,
					color: rgb(0.1, 0.1, 0.1),
				});
			});
			x += column.width;
		});

		y -= height;
		rule(header);
		y -= 6;
	}

	const income = rows
		.filter((row) => row.type === INCOME)
		.reduce((sum, row) => sum + Number(row.amount), 0);
	const expense = rows
		.filter((row) => row.type === EXPENSE)
		.reduce((sum, row) => sum + Number(row.amount), 0);

	const balance = carryOver + income - expense;

	write(periodLabel(period).title, 16);
	write(`Перенос остатка: ${money(carryOver)} ${currency}`);
	write(`Доход: ${money(income)} ${currency}`);
	write(`Расход: ${money(expense)} ${currency}`);
	write(`Баланс: ${money(balance)} ${currency}`);
	y -= 14;

	drawRow(
		columns.map((column) => column.title),
		true
	);

	if (!rows.length) {
		write('Нет операций за этот период');
	}

	for (const row of rows) {
		drawRow([
			`${minskFormat(row.created_at, true)} ${minskFormat(row.created_at, false)}`,
			row.type === EXPENSE ? 'Расход' : 'Доход',
			row.categories?.name ?? 'Без категории',
			row.note ?? '',
			`${money(Number(row.amount))} ${currency}`,
		]);
	}

	return Buffer.from(await pdf.save()).toString('base64');
}
