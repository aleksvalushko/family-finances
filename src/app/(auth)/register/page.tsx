import { createClient } from '@/lib/supabase/server';
import { RegisterFlow } from '@/components/auth/RegisterFlow';
import { DEFAULT_CATEGORIES } from '@/constants';

export default async function RegisterPage() {
	async function signUp(formData: FormData) {
		'use server';

		const supabase = await createClient();
		const email = String(formData.get('email') ?? '');
		const password = String(formData.get('password') ?? '');
		const name = String(formData.get('name') ?? '');
		const familyName = String(formData.get('familyName') ?? '');
		const code = String(formData.get('code') ?? '');
		const { data, error } = await supabase.auth.signUp({
			email,
			password,
			options: { data: { name } },
		});
		if (error) return { error: error.message };
		if (!data.session || !data.user) return { error: 'Не удалось создать сессию' };

		if (familyName) {
			const { data: family, error: familyError } = await supabase
				.from('families')
				.insert({ name: familyName, created_by: data.user.id })
				.select('id, invite_code')
				.single();

			if (familyError || !family) return { error: 'Не удалось создать семью' };

			const { error: updateError } = await supabase
				.from('profiles')
				.update({ family_id: family.id, email })
				.eq('id', data.user.id);

			if (updateError) return { error: 'Не удалось привязать семью' };

			const { error: categoriesError } = await supabase.from('categories').insert(
				DEFAULT_CATEGORIES.map((item) => ({
					family_id: family.id,
					name: item.name,
					icon: item.icon,
					type: item.type,
				}))
			);

			if (categoriesError) return { error: 'Не удалось создать категории' };

			return {
				mode: 'create' as const,
				familyName: familyName,
				inviteCode: family.invite_code,
			};
		}

		const { data: familyId, error: joinError } = await supabase.rpc('join_family', { code });

		if (joinError || !familyId) return { error: 'Не удалось войти в семью' };

		const { data: family, error: familyError } = await supabase
			.from('families')
			.select('name, invite_code')
			.eq('id', familyId)
			.single();

		if (familyError || !family) return { error: 'Не удалось получить код приглашения' };

		await supabase.from('profiles').update({ email }).eq('id', data.user.id);

		return {
			mode: 'join' as const,
			familyName: family.name,
			inviteCode: family.invite_code,
		};
	}

	return <RegisterFlow signUpAction={signUp} />;
}
