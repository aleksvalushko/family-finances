'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export function FamilyRealtime({ familyId }: { familyId: string }) {
	const router = useRouter();

	useEffect(() => {
		const supabase = createClient();
		let cancelled = false;
		let channel: ReturnType<typeof supabase.channel> | null = null;

		(async () => {
			const { data } = await supabase.auth.getSession();
			if (cancelled) return;

			if (data.session?.access_token) {
				await supabase.realtime.setAuth(data.session.access_token);
			}

			if (cancelled) return;

			channel = supabase
				.channel(`transactions:${familyId}`)
				.on(
					'postgres_changes',
					{
						event: '*',
						schema: 'public',
						table: 'transactions',
						filter: `family_id=eq.${familyId}`,
					},
					() => {
						router.refresh();
					}
				)
				.on(
					'postgres_changes',
					{
						event: '*',
						schema: 'public',
						table: 'categories',
						filter: `family_id=eq.${familyId}`,
					},
					() => router.refresh()
				)
				.on(
					'postgres_changes',
					{
						event: '*',
						schema: 'public',
						table: 'budget_limits',
						filter: `family_id=eq.${familyId}`,
					},
					() => router.refresh()
				)
				.on(
					'postgres_changes',
					{
						event: '*',
						schema: 'public',
						table: 'pillow',
						filter: `family_id=eq.${familyId}`,
					},
					() => router.refresh()
				)
				.subscribe();
		})();

		return () => {
			cancelled = true;
			if (channel) supabase.removeChannel(channel);
		};
	}, [familyId, router]);

	return null;
}
