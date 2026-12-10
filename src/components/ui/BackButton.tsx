'use client';

import React, { type ComponentProps } from 'react';
import { ChevronLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

type ButtonProps = ComponentProps<'button'>;

const BackButton = ({ className, onClick }: ButtonProps) => {
	const router = useRouter();

	return (
		<Button
			type='button'
			variant='ghost'
			size='icon'
			aria-label='Назад'
			onClick={onClick ?? (() => router.back())}
			className={`border-input-border bg-surface-3 text-muted-fg h-11 w-11 rounded-full border ${className}`}>
			<ChevronLeft />
		</Button>
	);
};
export default BackButton;
