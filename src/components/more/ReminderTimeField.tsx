'use client';

import { useState } from 'react';
import Input from '@/components/ui/Input';
import { createClient } from '@/lib/supabase/client';

export function ReminderTimeField({
																		initialTime,
																		disabled,
																	}: {
	initialTime: string;
	disabled: boolean;
}) {
	const [value, setValue] = useState(initialTime);
	const [saved, setSaved] = useState(initialTime);
	const [error, setError] = useState('');

	async function save() {
		if (!value || value === saved) return;
		setError('');
		const supabase = createClient();
		const {
			data: { user },
		} = await supabase.auth.getUser();
		if (!user) return;
		const { error: updateError } = await supabase
			.from('profiles')
			.update({ reminder_time: `${value}:00` })
			.eq('id', user.id);
		if (updateError) {
			setError(updateError.message);
			return;
		}
		setSaved(value);
	}

	return (
		<div>
			<label className='text-muted-fg mb-1 block text-[10px]' htmlFor='reminder-time'>
				Время напоминания
			</label>
			<Input
				id='reminder-time'
				type='time'
				className='reminder-time text-white border-0 h-fit bg-transparent rounded-[5px]'
				step={60}
				value={value}
				disabled={disabled}
				onChange={(event) => setValue(event.target.value)}
				onBlur={() => {
					void save();
				}}
			/>
			{error ? <p className='text-danger mt-2 text-[10px]'>{error}</p> : null}
		</div>
	);
}