'use client';

import { PERIOD } from '@/lib/period';
import { DEFAULT_CURRENCY, EXPENSE, MONTH } from '@/constants';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';
import Button from '@/components/ui/Button';
import { YearsPicker } from '@/components/activity/YearsPicker';
import { getMonthTransactions } from '@/app/(app)/actions';
import { formatMoney } from '@/lib/money';
import { usePreferences } from '@/context/PreferencesContext';

type PROPS = {
	draft: PERIOD;
	onChangeAction: (next: PERIOD) => void;
};

function toDate(date: string) {
	const [day, month, year] = date.split('-').map(Number);
	return new Date(year, month - 1, day);
}

export function PeriodMonthPicker({ draft, onChangeAction }: PROPS) {
	const preferences = usePreferences();
	const currency = preferences?.currency ?? DEFAULT_CURRENCY;

	const selected = toDate(draft.date);
	const currentYear = new Date().getFullYear();
	const [visibleYear, setVisibleYear] = useState<number>(currentYear);

	function onChange(monthIndex: number): PERIOD {
		return {
			mode: MONTH,
			date: format(new Date(visibleYear, monthIndex, 1), 'dd-MM-yyyy'),
		};
	}

	const MONTHS = Array.from({ length: 12 }, (_, monthIndex) => {
		const label = new Intl.DateTimeFormat('ru-RU', { month: 'short' }).format(
			new Date(2000, monthIndex, 1)
		);
		const short = label.replace('.', '');
		return {
			monthIndex,
			title: short.charAt(0).toUpperCase() + short.slice(1),
		};
	});

	const [totals, setTotals] = useState<number[]>(() => Array(12).fill(0));

	useEffect(() => {
		let cancelled = false;

		getMonthTransactions(visibleYear).then((data) => {
			if (cancelled || !data) return;

			const next = Array(12).fill(0);

			for (const row of data) {
				const monthIndex = new Date(row.created_at).getMonth();
				const amount = Number(row.amount);

				next[monthIndex] =
					row.type === EXPENSE ? next[monthIndex] - amount : next[monthIndex] + amount;
			}

			setTotals(next);
		});

		return () => {
			cancelled = true;
		};
	}, [visibleYear]);

	return (
		<div>
			<YearsPicker
				label={String(visibleYear)}
				onChangeYearAction={(delta) => setVisibleYear((prev) => prev + delta)}
			/>
			<div className='grid grid-cols-3 gap-2'>
				{MONTHS.map(({ monthIndex, title }) => {
					const isActive =
						draft.mode === MONTH &&
						selected.getFullYear() === visibleYear &&
						selected.getMonth() === monthIndex;
					const sum = totals[monthIndex];

					return (
						<Button
							key={monthIndex}
							type='button'
							variant='ghost'
							className={`calendar-month-grid ${isActive ? 'active' : ''}`}
							onClick={() => onChangeAction(onChange(monthIndex))}>
							<span className='text-[11px] font-bold'>{title}</span>
							<span className='text-[8px] font-medium'>
								{sum === 0 ? '—' : formatMoney(sum, currency)}
							</span>
						</Button>
					);
				})}
			</div>
		</div>
	);
}
