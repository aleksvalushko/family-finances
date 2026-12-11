'use client';

import { createContext, ReactNode, useContext, useState } from 'react';
import { CATEGORY_TYPE } from '@/types';

type CATEGORIES_CONTEXT = {
	categories: CATEGORY_TYPE[];
	hideCategory: (id: string) => void;
	showCategory: (id: string) => void;
};

const CategoriesContext = createContext<CATEGORIES_CONTEXT | null>(null);

export function CategoriesProvider({
	categories,
	children,
}: {
	categories: CATEGORY_TYPE[];
	children: ReactNode;
}) {
	const [hiddenIds, setHiddenIds] = useState<string[]>([]);

	function hideCategory(id: string) {
		setHiddenIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
	}

	function showCategory(id: string) {
		setHiddenIds((prev) => prev.filter((item) => item !== id));
	}

	const visible = categories.filter((item) => !hiddenIds.includes(item.id));

	return (
		<CategoriesContext value={{ categories: visible, hideCategory, showCategory }}>
			{children}
		</CategoriesContext>
	);
}

export function useCategories() {
	const value = useContext(CategoriesContext);
	if (!value) throw new Error('useCategories вызван вне CategoriesProvider');
	return value.categories;
}

export function useCategoryActions() {
	const value = useContext(CategoriesContext);
	if (!value) throw new Error('useCategoryActions вызван вне CategoriesProvider');
	return { hideCategory: value.hideCategory, showCategory: value.showCategory };
}
