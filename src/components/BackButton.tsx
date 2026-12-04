'use client';

import React, { type ComponentProps } from 'react';
import { ChevronLeft } from 'lucide-react';
import Button from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

type ButtonProps = ComponentProps<'button'>;

const BackButton = ({ className }: ButtonProps) => {
	const router = useRouter();

	return (
		<Button
			type='button'
			aria-label='Назад'
			onClick={() => router.back()}
			className={`border-input-border h-11 w-11 rounded-full border bg-[#132131] p-0 text-[#8291a4] shadow-none ${className}`}>
			<ChevronLeft />
		</Button>
	);
};
export default BackButton;
