import { ReactNode, Suspense } from 'react';
import { AppNav } from '@/components/AppNav';
import { AddButton } from '@/components/AddButton';
import { getCategories, getFamilyMembers } from '@/app/(app)/actions';
import { connection } from 'next/server';
import { CategoriesProvider } from '@/context/CategoriesContext';
import { TransactionDrawerProvider } from '@/context/TransactionDrawerContext';
import { AppShell } from '@/components/AppShell';
import { createClient } from '@/lib/supabase/server';
import { FamilyRealtime } from '@/components/FamilyRealtime';
import { OptimisticTransactionsProvider } from '@/context/OptimisticTransactionsContext';
import { PeriodDrawerProvider } from '@/context/PeriodDrawerContext';
import { PeriodButton } from '@/components/PeriodButton';
import { LimitsDrawerProvider } from '@/context/LimitsDrawerContext';
import { PreferencesProvider } from '@/context/PreferencesContext';
import { DEFAULT_CURRENCY, MONTH } from '@/constants';
import { redirect } from 'next/navigation';
import { FamilyMembersProvider } from '@/context/FamilyMembersContext';
import { PillowDrawerProvider } from '@/context/PillowDrawerContext';
import { OptimisticPillowProvider } from '@/context/OptimisticPillowContext';
import { MutationError } from '@/components/MutationError';

export default async function AppLayout({ children }: { children: ReactNode }) {
	return (
		<OptimisticTransactionsProvider>
			<OptimisticPillowProvider>
				<TransactionDrawerProvider>
					<LimitsDrawerProvider>
						<PillowDrawerProvider>
							<PeriodDrawerProvider>
								<AppShell>
									<Suspense fallback={null}>
										<RealtimeSlot />
									</Suspense>

									<Suspense fallback={null}>
										<PreferencesSlot>
											<MembersSlot>
												<CategoriesSlot>
													<div className='flex min-h-0 flex-1 flex-col overflow-hidden pt-4'>
														<MutationError />
														{children}
													</div>

													<AppNav />
												</CategoriesSlot>
											</MembersSlot>
										</PreferencesSlot>
									</Suspense>
								</AppShell>
							</PeriodDrawerProvider>
						</PillowDrawerProvider>
					</LimitsDrawerProvider>
				</TransactionDrawerProvider>
			</OptimisticPillowProvider>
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

	if (!profile?.family_id) redirect('/onboarding');

	return <FamilyRealtime familyId={profile.family_id} />;
}

async function CategoriesSlot({ children }: { children: ReactNode }) {
	// connection() нужен, чтобы layout не закешировал чужой или пустой список.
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

async function PreferencesSlot({ children }: { children: ReactNode }) {
	// connection() нужен, чтобы layout не закешировал чужой или пустой список.
	await connection();

	const supabase = await createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) {
		return (
			<PreferencesProvider preferences={{ currency: DEFAULT_CURRENCY, defaultPeriod: MONTH }}>
				{children}
			</PreferencesProvider>
		);
	}

	const { data: profile } = await supabase
		.from('profiles')
		.select('currency, default_period')
		.eq('id', user.id)
		.single();

	return (
		<PreferencesProvider
			preferences={{
				currency: profile?.currency ?? DEFAULT_CURRENCY,
				defaultPeriod: profile?.default_period ?? MONTH,
			}}>
			{children}
		</PreferencesProvider>
	);
}

async function MembersSlot({ children }: { children: ReactNode }) {
	// connection() нужен, чтобы layout не закешировал чужой или пустой список.
	await connection();

	const members = await getFamilyMembers();

	return <FamilyMembersProvider members={members}>{children}</FamilyMembersProvider>;
}
