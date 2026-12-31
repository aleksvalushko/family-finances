'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import {
	BREAKDOWN_ITEM,
	EXPORT_FORMAT,
	FAMILY_MEMBER_TYPE,
	PERIOD_MODE,
	PILLOW_DRAFT,
	PILLOW_KIND,
	PROFILE_TYPE,
	TRANSACTION_DRAFT,
	TRANSACTION_OPTION_TYPE,
	TRANSACTION_TYPE,
} from '@/types';
import { CategoryIconName } from '@/lib/category-icons';
import { mapTransactions } from '@/lib/transactions';
import { currentMonth, getRange, PERIOD } from '@/lib/period';
import {
	COLORS,
	CURRENCIES,
	CURRENCY_CODE,
	DAY,
	DEFAULT_CURRENCY,
	EXPENSE,
	INCOME,
	MEMBERS_AVATAR_COLORS,
	MONTH,
	NOTE_HISTORY_LIMIT,
	NOTE_SUGGESTIONS_LIMIT,
	YEAR,
} from '@/constants';
import { redirect } from 'next/navigation';
import { buildPdf } from '@/lib/export-pdf';
import { mapPillow } from '@/lib/pillow';

function normalizeNote(note: string) {
	return note.trim().replace(/\s+/g, ' ').toLocaleLowerCase('ru-RU');
}

export async function getNoteSuggestions(categoryId: string) {
	if (!categoryId) return [];

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { data: rows } = await supabase
		.from('transactions')
		.select('note, created_at')
		.eq('family_id', profile.family_id)
		.eq('category_id', categoryId)
		.not('note', 'is', null)
		.order('created_at', { ascending: false })
		.limit(NOTE_HISTORY_LIMIT);

	const counts = new Map<string, { label: string; count: number; lastAt: string }>();

	for (const row of rows ?? []) {
		const raw = row.note?.trim() ?? '';
		if (!raw) continue;

		const key = normalizeNote(raw);
		const current = counts.get(key);

		if (current) current.count += 1;
		else {
			counts.set(key, {
				label: raw.replace(/\s+/g, ' '),
				count: 1,
				lastAt: row.created_at,
			});
		}
	}

	return [...counts.values()]
		.sort((a, b) => b.count - a.count || b.lastAt.localeCompare(a.lastAt))
		.slice(0, NOTE_SUGGESTIONS_LIMIT)
		.map((item) => item.label);
}

async function spentByCategory(start: Date, end: Date) {
	const empty = new Map<string, number>();

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return empty;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return empty;

	const { data: rows } = await supabase
		.from('transactions')
		.select('amount, type, category_id')
		.eq('family_id', profile.family_id)
		.eq('type', EXPENSE)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString());

	const spentByCategory = new Map<string, number>();

	for (const row of rows ?? []) {
		if (!row.category_id) continue;
		const prev = spentByCategory.get(row.category_id) ?? 0;
		spentByCategory.set(row.category_id, prev + Number(row.amount));
	}

	return spentByCategory;
}

export async function getFamilyInfo() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return null;

	const { data: family } = await supabase
		.from('families')
		.select('name, invite_code')
		.eq('id', profile.family_id)
		.single();

	const { data: members } = await supabase
		.from('profiles')
		.select('id, display_name, email')
		.eq('family_id', profile.family_id);

	const sortedMembers = (members ?? []).sort((a, b) => {
		if (a.id === user.id) return -1;
		if (b.id === user.id) return 1;
		return 0;
	});

	return { family, members: sortedMembers };
}

export async function updateProfile(profileInfo: PROFILE_TYPE) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { data, error } = await supabase
		.from('profiles')
		.update({
			display_name: profileInfo.displayName,
		})
		.eq('id', profileInfo.id)
		.eq('family_id', profile.family_id)
		.select('id');

	if (error) return { error: error.message };
	if (!data?.length) return { error: 'Запись не найдена' };

	const nextFamilyName = profileInfo.familyName?.trim();

	if (nextFamilyName) {
		const { data: renamed, error: renameError } = await supabase
			.from('families')
			.update({ name: nextFamilyName })
			.eq('id', profile.family_id)
			.eq('created_by', user.id)
			.select('id');

		if (renameError) return { error: renameError.message };
		if (!renamed?.length) return { error: 'Название может менять только владелец' };
	}

	revalidatePath('/');
	revalidatePath('/budget');
	revalidatePath('/activity');
	revalidatePath('/more');
	revalidatePath('/profile');
	redirect('/more');
}

export async function getFamilyMembers(): Promise<FAMILY_MEMBER_TYPE[]> {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { data: members } = await supabase
		.from('profiles')
		.select('id, display_name')
		.eq('family_id', profile.family_id)
		.order('created_at', { ascending: true })
		.order('id', { ascending: true });

	return (members ?? []).map((member, index) => ({
		id: member.id,
		displayName: member.display_name ?? '',
		isMe: member.id === user.id,
		color: MEMBERS_AVATAR_COLORS[index % MEMBERS_AVATAR_COLORS.length],
	}));
}

export async function getCategories() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { data: categories } = await supabase
		.from('categories')
		.select('id, name, icon, type')
		.eq('family_id', profile.family_id)
		.order('created_at', { ascending: true })
		.order('id', { ascending: true });

	if (!categories?.length) return [];

	return categories;
}

export async function createCategory(input: {
	name: string;
	icon: CategoryIconName;
	type: TRANSACTION_OPTION_TYPE;
}) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase.from('categories').insert({
		family_id: profile.family_id,
		name: input?.name?.trim() === '' ? null : input?.name?.trim(),
		icon: input?.icon || null,
		type: input?.type || null,
	});

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/activity');
	return {};
}

export async function updateCategory(input: { id: string; name: string; icon: CategoryIconName }) {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const name = input.name.trim();

	if (!name) return { error: 'Введите название' };

	const { error } = await supabase
		.from('categories')
		.update({ name, icon: input.icon })
		.eq('id', input.id)
		.eq('family_id', profile.family_id);

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/activity');
	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	return {};
}

export async function deleteCategory(id: string) {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error: transactionsError } = await supabase
		.from('transactions')
		.update({ category_id: null })
		.eq('category_id', id)
		.eq('family_id', profile.family_id);

	if (transactionsError) return { error: transactionsError.message };

	const { error: limitsError } = await supabase
		.from('budget_limits')
		.delete()
		.eq('category_id', id)
		.eq('family_id', profile.family_id);

	if (limitsError) return { error: limitsError.message };

	const { error } = await supabase
		.from('categories')
		.delete()
		.eq('id', id)
		.eq('family_id', profile.family_id);

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/activity');
	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	return {};
}

export async function getTransactions(limit?: number) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { start, end } = currentMonth();

	const query = supabase
		.from('transactions')
		.select('id, user_id, amount, type, note, created_at, categories(name, icon), category_id')
		.eq('family_id', profile.family_id)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString())
		.order('created_at', { ascending: false });

	const { data: transactions } = await (limit ? query.limit(limit) : query);

	if (!transactions?.length) return [];
	return mapTransactions(transactions);
}

export async function getMonthTransactions(year: number) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { start, end } = getRange({ mode: YEAR, date: `01-01-${year}` });

	const { data: rows } = await supabase
		.from('transactions')
		.select('amount, type, created_at')
		.eq('family_id', profile.family_id)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString())
		.order('created_at', { ascending: false });

	return rows;
}

export async function createTransaction(input: {
	id: string;
	amount: number;
	type: TRANSACTION_OPTION_TYPE;
	note?: string | null;
	categoryId?: string | null;
	createdAt: Date;
}) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase.from('transactions').insert({
		id: input.id,
		family_id: profile.family_id,
		user_id: user.id,
		amount: input.amount,
		type: input.type,
		note: input?.note?.trim() === '' ? null : input?.note?.trim(),
		category_id: input?.categoryId || null,
		created_at: input.createdAt ?? new Date(),
	});

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/activity');
	return {};
}

export async function updateTransaction(transaction: TRANSACTION_DRAFT) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { data, error } = await supabase
		.from('transactions')
		.update({
			amount: transaction.amount,
			type: transaction.type,
			note: transaction.note?.trim() || null,
			category_id: transaction.categoryId || null,
			created_at: transaction.createdAt ?? new Date(),
		})
		.eq('id', transaction.id)
		.eq('family_id', profile.family_id)
		.select('id');

	if (error) return { error: error.message };
	if (!data?.length) return { error: 'Запись не найдена' };

	revalidatePath('/');
	revalidatePath('/activity');
	return {};
}

export async function deleteTransaction(transactionId: string) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase
		.from('transactions')
		.delete()
		.eq('id', transactionId)
		.eq('family_id', profile.family_id);

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/activity');
	return {};
}

export async function getBudgetLimits(period: PERIOD) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { start, end } = getRange(period);
	const month = `${start.getFullYear()}-${String(start.getMonth() + 1).padStart(2, '0')}-01`; // '2026-10-01'

	const { data } = await supabase
		.from('budget_limits')
		.select('id, amount, month, category_id, categories(name, icon, type)')
		.eq('family_id', profile.family_id)
		.eq('month', month)
		.order('created_at', { ascending: true });

	const spentBudget = await spentByCategory(start, end);

	const limits = (data ?? []).map((row) => ({
		id: row.id,
		amount: Number(row.amount),
		month: row.month,
		categoryId: row.category_id,
		categories: (Array.isArray(row.categories) ? row.categories[0] : row.categories) ?? null,
	}));

	return limits.map((limit) => {
		const spent = spentBudget.get(limit.categoryId) ?? 0;
		return { ...limit, spent };
	});
}

export async function createBudgetLimit(input: {
	categoryId: string;
	amount: number;
	month: string; // '2026-10-01'
}) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };
	if (!input.categoryId) return { error: 'Выберите категорию' };
	if (!(input.amount > 0)) return { error: 'Лимит должен быть больше 0' };

	const { error } = await supabase.from('budget_limits').insert({
		family_id: profile.family_id,
		category_id: input.categoryId,
		month: input.month,
		amount: input.amount,
	});

	if (error) {
		if (error.code === '23505') {
			return { error: 'Лимит для этой категории уже есть' };
		}
		return { error: error.message };
	}

	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	return {};
}

export async function updateBudgetLimit(input: { id: string; amount: number }) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };
	if (!(input.amount > 0)) return { error: 'Лимит должен быть больше 0' };

	const { data, error } = await supabase
		.from('budget_limits')
		.update({ amount: input.amount })
		.eq('id', input.id)
		.eq('family_id', profile.family_id)
		.select('id');

	if (error) return { error: error.message };
	if (!data?.length) return { error: 'Запись не найдена' };

	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	return {};
}

export async function deleteBudgetLimit(limitId: string) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase
		.from('budget_limits')
		.delete()
		.eq('id', limitId)
		.eq('family_id', profile.family_id);

	if (error) return { error: error.message };

	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	return {};
}

export async function getExpenseBreakdown(
	period: PERIOD
): Promise<{ total: number; items: BREAKDOWN_ITEM[] }> {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { total: 0, items: [] };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { total: 0, items: [] };

	const { start, end } = getRange(period);

	const { data: rows } = await supabase
		.from('transactions')
		.select('amount, category_id, categories(name, icon), note, created_at')
		.eq('family_id', profile.family_id)
		.eq('type', EXPENSE)
		.gte('created_at', start.toISOString())
		.lt('created_at', end.toISOString());

	type BUCKET = {
		id: string;
		name: string;
		icon: string | null;
		amount: number;
		entries: { note: string | null; amount: number; createdAt: string }[];
	};

	const map = new Map<string, BUCKET>();

	for (const row of rows ?? []) {
		const key = row.category_id ?? 'other';
		const category = Array.isArray(row.categories) ? row.categories[0] : row.categories;
		const amount = Number(row.amount);
		const entry = {
			note: row.note,
			amount,
			createdAt: row.created_at,
		};

		const prev = map.get(key);

		if (prev) {
			prev.amount += amount;
			prev.entries.push(entry);
		} else {
			map.set(key, {
				id: key,
				name: key === 'other' ? 'Другое' : (category?.name ?? 'Другое'),
				icon: category?.icon ?? null,
				amount,
				entries: [entry],
			});
		}
	}

	for (const bucket of map.values()) {
		bucket.entries.sort((a, b) =>
			a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0
		);
	}

	const items = [...map.values()].sort((a, b) => b.amount - a.amount);
	const total = items.reduce((sum, item) => sum + item.amount, 0);

	return {
		total,
		items: items.map((item, i) => ({
			id: item.id,
			name: item.name,
			value: item.amount,
			percent: total > 0 ? Math.round((item.amount / total) * 100) : 0,
			color: COLORS[i % COLORS.length],
			fill: COLORS[i % COLORS.length],
			entries: item.entries.map(({ note, amount }) => ({ note, amount })),
		})),
	};
}

export async function updatePreferences(input: {
	currency: CURRENCY_CODE;
	defaultPeriod: PERIOD_MODE;
}) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const currencyRaw = input.currency.trim();
	const periodRaw = input.defaultPeriod.trim().toLowerCase();

	const currency = CURRENCIES.find((item) => item.code === currencyRaw)?.code;
	if (!currency) return { error: 'Нет такой валюты.' };

	const defaultPeriod =
		periodRaw === DAY || periodRaw === MONTH || periodRaw === YEAR ? periodRaw : null;
	if (!defaultPeriod) return { error: 'Нет такого периода.' };

	const { data, error } = await supabase
		.from('profiles')
		.update({
			currency,
			default_period: defaultPeriod,
		})
		.eq('id', user.id)
		.select('id');

	if (error) return { error: error.message };
	if (!data?.length) return { error: 'Запись не найдена' };

	revalidatePath('/');
	revalidatePath('/activity');
	revalidatePath('/budget');
	revalidatePath('/budget/analytics');
	revalidatePath('/more');
	revalidatePath('/settings');
	redirect('/more');
}

function formatInMinsk(iso: string, date?: string) {
	return date
		? new Intl.DateTimeFormat('ru-RU', {
				timeZone: 'Europe/Minsk',
				day: '2-digit',
				month: '2-digit',
				year: 'numeric',
			}).format(new Date(iso))
		: new Intl.DateTimeFormat('ru-RU', {
				timeZone: 'Europe/Minsk',
				hour: '2-digit',
				minute: '2-digit',
				hour12: false,
			}).format(new Date(iso));
}

function csvCell(value: string) {
	if (/[;"\n\r]/.test(value)) return `"${value.replaceAll('"', '""')}"`;
	return value;
}

function buildCsv(rows: TRANSACTION_TYPE[], currency: string) {
	const header = ['Дата', 'Время', 'Тип', 'Категория', 'Заметка', 'Сумма', 'Валюта'].join(';');
	const lines = rows.map((row) =>
		[
			formatInMinsk(row.created_at, 'date'),
			formatInMinsk(row.created_at),
			row.type === EXPENSE ? 'Расход' : 'Доход',
			row.categories?.name ?? '',
			row.note ?? '',
			Number(row.amount).toFixed(2).replace('.', ','),
			currency,
		]
			.map(csvCell)
			.join(';')
	);
	return `\uFEFF${[header, ...lines].join('\n')}`;
}

export async function exportTransactionsCsv(period: PERIOD, format: EXPORT_FORMAT) {
	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id, currency')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return null;

	const currency = profile?.currency ?? DEFAULT_CURRENCY;

	const { start, end } = getRange(period);

	const pageSize = 1000;
	const rows = [];

	for (let from = 0; ; from += pageSize) {
		const { data, error } = await supabase
			.from('transactions')
			.select('id, user_id, amount, type, note, created_at, categories(name, icon), category_id')
			.eq('family_id', profile.family_id)
			.gte('created_at', start.toISOString())
			.lt('created_at', end.toISOString())
			.order('created_at', { ascending: false })
			.order('id', { ascending: false })
			.range(from, from + pageSize - 1);

		if (error) return { error: error.message };

		rows.push(...(data ?? []));

		if (!data || data.length < pageSize) break;
	}

	let carryOver = 0;

	const { data: prior } = await supabase
		.from('transactions')
		.select('amount, type')
		.eq('family_id', profile.family_id)
		.lt('created_at', start.toISOString());

	for (const row of prior ?? []) {
		const amount = Number(row.amount);
		carryOver += row.type === INCOME ? amount : -amount;
	}

	const transactions = mapTransactions(rows);
	const filename = `family-finances-${period.date}.${format}`;

	if (format === 'pdf') {
		return { base64: await buildPdf(transactions, carryOver, currency, period), filename };
	}
	return { csv: buildCsv(transactions, currency), filename };
}

export async function getPillowHistory() {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return [];

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return [];

	const { data: rows } = await supabase
		.from('pillow')
		.select('id, user_id, amount, kind, note, created_at')
		.eq('family_id', profile.family_id)
		.order('created_at', { ascending: false });

	if (!rows?.length) return [];
	return mapPillow(rows);
}

export async function createPillowEntry(input: {
	id: string;
	amount: number;
	kind: PILLOW_KIND;
	note?: string | null;
	createdAt: Date;
}) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase.from('pillow').insert({
		id: input.id,
		family_id: profile.family_id,
		user_id: user.id,
		amount: input.amount,
		kind: input.kind,
		note: input?.note?.trim() === '' ? null : input?.note?.trim(),
		created_at: input.createdAt ?? new Date(),
	});

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/pillow');
	return {};
}

export async function updatePillowEntry(pillowEntry: PILLOW_DRAFT) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { data, error } = await supabase
		.from('pillow')
		.update({
			amount: pillowEntry.amount,
			kind: pillowEntry.kind,
			note: pillowEntry.note?.trim() || null,
			created_at: pillowEntry.createdAt ?? new Date(),
		})
		.eq('id', pillowEntry.id)
		.eq('family_id', profile.family_id)
		.select('id');

	if (error) return { error: error.message };
	if (!data?.length) return { error: 'Запись не найдена' };

	revalidatePath('/');
	revalidatePath('/pillow');
	return {};
}

export async function deletePillowEntry(pillowEntryId: string) {
	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return { error: 'Нет сессии' };

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (!profile?.family_id) return { error: 'Нет семьи' };

	const { error } = await supabase
		.from('pillow')
		.delete()
		.eq('id', pillowEntryId)
		.eq('family_id', profile.family_id);

	if (error) return { error: error.message };

	revalidatePath('/');
	revalidatePath('/pillow');
	return {};
}
