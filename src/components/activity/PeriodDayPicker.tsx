'use client';

import { PERIOD } from '@/lib/period';
import { Calendar } from '@/components/ui/Calendar';
import { ru } from 'date-fns/locale/ru';
import { DAY } from '@/constants';
import { format } from 'date-fns';

type PROPS = {
	draft: PERIOD;
	onChangeAction: (next: PERIOD) => void;
};

function toDate(date: string) {
	const [day, month, year] = date.split('-').map(Number);
	return new Date(year, month - 1, day);
}

export function PeriodDayPicker({ draft, onChangeAction }: PROPS) {
	const selected = toDate(draft.date);

	return (
		<Calendar
			mode='single'
			locale={ru}
			weekStartsOn={1}
			selected={selected}
			showOutsideDays={false}
			defaultMonth={selected}

			onSelect={(date) => {
				if (!date) return;
				onChangeAction({ mode: DAY, date: format(date, 'dd-MM-yyyy') });
			}}
			className='w-full bg-transparent p-0'
		/>
	);
}
