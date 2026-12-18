import {
	Banknote,
	CarFront,
	ChartNoAxesColumn,
	CircleDollarSign,
	Coffee,
	CreditCard,
	Ellipsis,
	Gift,
	GraduationCap,
	Groceries,
	Handbag,
	Heart,
	Home,
	Popcorn,
	UserGroup,
	Users,
	Wallet,
	Cat,
	Settings,
	LogOut,
	type LucideIcon,
	Hamburger,
	Swords,
	ShoppingCartPlus,
	ShieldPlus,
	RadioTower,
	CreditCardMinus,
	Repeat2,
	Languages,
	CreditCardPlus,
	ChessQueen,
	ArrowDownToLine,
	Dumbbell,
} from 'lucide-react';
import { createElement } from 'react';

export const categoryIcons = {
	Groceries,
	CarFront,
	Home,
	Popcorn,
	CircleDollarSign,
	Ellipsis,
	GraduationCap,
	Users,
	Heart,
	Banknote,
	Wallet,
	UserGroup,
	ChartNoAxesColumn,
	Gift,
	Coffee,
	CreditCard,
	Handbag,
	Cat,
	Settings,
	LogOut,
	Hamburger,
	Swords,
	ShoppingCartPlus,
	ShieldPlus,
	RadioTower,
	CreditCardMinus,
	Repeat2,
	Languages,
	CreditCardPlus,
	ChessQueen,
	ArrowDownToLine,
	Dumbbell,
} satisfies Record<string, LucideIcon>;

export type CategoryIconName = keyof typeof categoryIcons;

const HIDDEN_FROM_PICKER = new Set<CategoryIconName>(['Settings', 'ArrowDownToLine', 'LogOut']);

export const categoryPickerNames = (Object.keys(categoryIcons) as CategoryIconName[]).filter(
	(name) => !HIDDEN_FROM_PICKER.has(name)
);

function isCategoryIconName(name: string): name is CategoryIconName {
	return Object.hasOwn(categoryIcons, name);
}

export function getCategoryIcon(name: string): LucideIcon {
	if (isCategoryIconName(name)) return categoryIcons[name];
	return Ellipsis;
}

export function CategoryIcon({ name, className }: { name?: string | null; className?: string }) {
	return createElement(getCategoryIcon(name ?? ''), { className });
}
