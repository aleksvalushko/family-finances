import { createClient } from '@/lib/supabase/server';
import { connection } from 'next/server';
import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { FamilyPagesHeader } from '@/components/family/FamilyPagesHeader';
import { getFamilyInfo } from '@/app/(app)/actions';
import { getShortName } from '@/lib/shortName';
import { pluralLabel } from '@/lib/plural';
import { MEMBERS_AVATAR_COLORS } from '@/constants';
import Link from 'next/link';
import { CopyInviteButton } from '@/components/CopyInviteButton';
import { ActionsList, ExportDataDrawer } from '@/components/more/ActionsList';
import { MorePage } from '@/components/pages/MorePage';
import { MoreFallback } from '@/app/(app)/more/MoreFallback';

async function signOut() {
	'use server';

	const supabase = await createClient();

	await supabase.auth.signOut();

	redirect('/login');
}

async function MoreContent() {
	await connection();

	const supabase = await createClient();

	const {
		data: { user },
	} = await supabase.auth.getUser();

	if (!user) return null;

	const familyInfo = await getFamilyInfo();

	const me = familyInfo?.members?.find((member) => member.id === user.id);

	return (
		<>
			<MorePage
				header={
					<FamilyPagesHeader
						eyebrow='Семья и аккаунт'
						title='Еще'
						userName={me?.display_name ?? ''}
					/>
				}
				family={
					<div className='family-card tablet:min-h-[200px]'>
						<div className='family-avatar'>
							{familyInfo?.family?.name ? getShortName(familyInfo.family.name) : '?'}
						</div>
						<div>
							<span className='text-label text-[9px] tracking-[.14em] uppercase'>
								Семейное пространство
							</span>
							<h2 className='m-[3px_0_2px] text-[17px]'>{familyInfo?.family?.name}</h2>
							<div className='text-label text-[11px]'>
								<span>
									{pluralLabel(familyInfo?.members?.length ?? 1, [
										'член семьи',
										'члена семьи',
										'членов семьи',
									])}
								</span>
								<span className='mx-2'>•</span>
								<span>Личный</span>
							</div>
						</div>
					</div>
				}
				members={
					<div className='flex h-full min-h-0 flex-col gap-4'>
						<div className='mt-2 w-full shrink-0'>
							<p className='eyebrow items-start'>Члены семьи</p>
							<h3 className='text-[19px] tracking-[-.03em]'>Ваш семейный бюджет</h3>
						</div>
						<div className='more-card tablet:justify-start min-h-0 flex-1 overflow-y-auto'>
							{familyInfo?.members?.map((member, index) => {
								const isMe = user.id === member.id;
								const { bg, fg } = MEMBERS_AVATAR_COLORS[index % MEMBERS_AVATAR_COLORS.length];

								return (
									<div
										key={member.id}
										className='flex w-full items-center justify-between p-[11px_14px]'>
										<div className='flex items-center gap-2'>
											<span className='member-avatar' style={{ backgroundColor: bg, color: fg }}>
												{member?.display_name ? getShortName(member.display_name) : '?'}
											</span>
											<div className='flex flex-col text-left'>
												<span className='text-[13px] font-bold'>{member.display_name}</span>
												<span className='text-muted-fg text-[10px]'>
													{isMe ? 'Вы' : member.email}
												</span>
											</div>
										</div>
										{isMe ? (
											<Link
												href='/profile'
												className='text-muted-fg flex w-fit items-center text-[11px]'>
												Посмотреть профиль <ChevronRight className='size-4' />
											</Link>
										) : (
											<span className='text-muted-fg flex w-fit items-center text-[10px]'>
												Член семьи
											</span>
										)}
									</div>
								);
							})}
							<div className='bg-surface-3 flex w-full items-center justify-between border-t p-[11px_14px]'>
								<div className='flex flex-col'>
									<span className='text-muted-fg text-[9px] tracking-[.12em] uppercase'>
										Код приглашения
									</span>
									<span className='mt-[2px] text-[13px] tracking-[.08em]'>
										{familyInfo?.family?.invite_code}
									</span>
								</div>
								<CopyInviteButton code={familyInfo?.family?.invite_code ?? ''} />
							</div>
						</div>
					</div>
				}
				actions={
					<div className='flex h-full min-h-0 flex-col'>
						<span className='eyebrow m-[10px_0_13px] w-full shrink-0 text-left'>Действия</span>
						<ActionsList signOutAction={signOut} />
					</div>
				}
			/>
			<ExportDataDrawer />
		</>
	);
}

export default function More() {
	return (
		<Suspense fallback={<MoreFallback />}>
			<MoreContent />
		</Suspense>
	);
}
