'use client';

import { createContext, ReactNode, useContext } from 'react';
import { FAMILY_MEMBER_TYPE } from '@/types';

const FamilyMembersContext = createContext<FAMILY_MEMBER_TYPE[] | null>(null);

export function FamilyMembersProvider({
	members,
	children,
}: {
	members: FAMILY_MEMBER_TYPE[];
	children: ReactNode;
}) {
	return <FamilyMembersContext value={members}>{children}</FamilyMembersContext>;
}

export function useFamilyMembers() {
	const value = useContext(FamilyMembersContext);
	if (!value) throw new Error('useFamilyMembers вызван вне FamilyMembersProvider');
	return value;
}

export function useFamilyMember(userId: string) {
	const members = useFamilyMembers();
	return members.find((member) => member.id === userId) ?? null;
}

export function useCurrentMember() {
	const members = useFamilyMembers();
	return members.find((member) => member.isMe) ?? null;
}
