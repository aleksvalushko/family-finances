import { ReactNode, Suspense } from 'react';
import { BottomNav } from '@/components/BottomNav';
import { AddButton } from '@/components/AddButton';
import { getCategories } from '@/app/(app)/actions';
import { connection } from 'next/server';
import { CategoriesProvider } from '@/context/CategoriesContext';
import { TransactionDrawerProvider } from '@/context/TransactionDrawerContext';
import { PendingProvider } from '@/context/PendingContext';
import { AppShell } from '@/components/AppShell';
import { createClient } from '@/lib/supabase/server';
import { FamilyRealtime } from '@/components/FamilyRealtime';
import { OptimisticTransactionsProvider } from '@/context/OptimisticTransactionsContext';
import { PeriodDrawerProvider } from '@/context/PeriodDrawerContext';
import { PeriodButton } from '@/components/PeriodButton';
import { LimitsDrawerProvider } from '@/context/LimitsDrawerContext';

export default async function AppLayout({ children }: { children: ReactNode }) {
	return (
		<OptimisticTransactionsProvider>
			<TransactionDrawerProvider>
				<LimitsDrawerProvider>
					<PeriodDrawerProvider>
						<PendingProvider>
							<AppShell>
								<Suspense fallback={null}>
									<RealtimeSlot />
								</Suspense>

								<Suspense fallback={null}>
									<CategoriesSlot>
										<div className='flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain pt-4'>
											{children}
										</div>

										<BottomNav />
									</CategoriesSlot>
								</Suspense>
							</AppShell>
						</PendingProvider>
					</PeriodDrawerProvider>
				</LimitsDrawerProvider>
			</TransactionDrawerProvider>
		</OptimisticTransactionsProvider>
	);
}

async function RealtimeSlot() {
	await connection();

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

	return <FamilyRealtime familyId={profile.family_id} />;
}

async function CategoriesSlot({ children }: { children: ReactNode }) {
	await connection();
	const categories = await getCategories();

	return (
		<CategoriesProvider categories={categories}>
			{children}
			<AddButton />
			<PeriodButton />
		</CategoriesProvider>
	);
}
