'use client';

import TextField from '@/components/ui/TextField';

export function ProfileForm({
	initialEmail,
	initialName,
	familyName,
	isOwner,
}: {
	initialEmail: string;
	initialName: string;
	familyName?: string;
	isOwner?: boolean;
}) {
	return (
		<div className='profile-form gap-y-[15px]'>
			{isOwner && <TextField label='Название семьи' name='familyName' defaultValue={familyName} />}
			<TextField
				label='Имя'
				name='name'
				hint='Ваш партнёр видит это имя в семейном пространстве.'
				defaultValue={initialName}
			/>
			<TextField
				label='E-mail'
				name='email'
				type='email'
				disabled={true}
				hint='Используется только для входа в систему.'
				defaultValue={initialEmail}
			/>
		</div>
	);
}
