'use client';

import { PERIOD } from '@/lib/period';
import { YEAR } from '@/constants';
import { format } from 'date-fns';
import { useState } from 'react';
import Button from '@/components/ui/Button';
import { YearsPicker } from '@/components/activity/YearsPicker';

type PROPS = {
	draft: PERIOD;
	onChangeAction: (next: PERIOD) => void;
};

function toDate(date: string) {
	const [day, month, year] = date.split('-').map(Number);
	return new Date(year, month - 1, day);
}

export function PeriodYearPicker({ draft, onChangeAction }: PROPS) {
	const WINDOW = 9;

	function windowStartFor(year: number) {
		return Math.floor(year / WINDOW) * WINDOW;
	}

	const selected = toDate(draft.date);
	const selectedYear = selected.getFullYear();
	const [startYear, setStartYear] = useState(() => windowStartFor(selectedYear));

	const YEARS = Array.from({ length: WINDOW }, (_, i) => startYear + i);

	return (
		<div>
			<YearsPicker
				label={`${startYear} – ${startYear + WINDOW - 1}`}
				onChangeYearAction={(delta) => setStartYear((prev) => prev + delta * WINDOW)}
			/>
			<div className='grid grid-cols-3 gap-2'>
				{YEARS.map((year) => {
					const isActive = draft.mode === YEAR && selected.getFullYear() === year;

					return (
						<Button
							key={year}
							type='button'
							variant='ghost'
							className={`calendar-month-grid ${isActive ? 'active' : ''}`}
							onClick={() =>
								onChangeAction({
									mode: YEAR,
									date: format(new Date(year, 0, 1), 'dd-MM-yyyy'),
								})
							}>
							<span className='text-[11px] font-bold'>{year}</span>
						</Button>
					);
				})}
			</div>
		</div>
	);
}
