import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { OnboardingForm } from '@/components/auth/OnboardingForm';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { DEFAULT_CATEGORIES } from '@/constants';

async function OnboardingContent({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
	await connection();

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) redirect('/login');

	const { data: profile } = await supabase
		.from('profiles')
		.select('family_id')
		.eq('id', user.id)
		.single();

	if (profile?.family_id) redirect('/');

	async function createOrJoin(formData: FormData) {
		'use server';

		const supabase = await createClient();

		const {
			data: { user },
		} = await supabase.auth.getUser();

		if (!user) redirect('/login');

		const familyName = String(formData.get('familyName') ?? '').trim();
		const code = String(formData.get('code') ?? '').trim();

		if (!familyName && !code) {
			redirect('/onboarding?error=' + encodeURIComponent('Введите название или код'));
		}

		if (familyName) {
			const { data: family, error: familyError } = await supabase
				.from('families')
				.insert({ name: familyName, created_by: user.id })
				.select('id')
				.single();
			if (familyError || !family) {
				redirect('/onboarding?error=' + encodeURIComponent('Не удалось создать семью'));
			}
			const { error: updateError } = await supabase
				.from('profiles')
				.update({ family_id: family.id, email: user.email })
				.eq('id', user.id);

			if (updateError) {
				redirect('/onboarding?error=' + encodeURIComponent('Не удалось привязать семью'));
			}

			const { error: categoriesError } = await supabase.from('categories').insert(
				DEFAULT_CATEGORIES.map((item) => ({
					family_id: family.id,
					name: item.name,
					icon: item.icon,
					type: item.type,
				}))
			);

			if (categoriesError)
				redirect('/onboarding?error=' + encodeURIComponent('Не удалось создать категории'));

			redirect('/');
		}

		const { data: familyId, error: joinError } = await supabase.rpc('join_family', { code });

		if (joinError || !familyId) {
			redirect('/onboarding?error=' + encodeURIComponent('Не удалось войти в семью'));
		}

		await supabase.from('profiles').update({ email: user.email }).eq('id', user.id);

		redirect('/');
	}

	const { error } = await searchParams;

	return <OnboardingForm action={createOrJoin} error={error ?? null} />;
}

export default function OnboardingPage({
	searchParams,
}: {
	searchParams: Promise<{ error?: string }>;
}) {
	return (
		<Suspense fallback={null}>
			<OnboardingContent searchParams={searchParams} />
		</Suspense>
	);
}
