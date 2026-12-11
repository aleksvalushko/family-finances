'use client';

import { useFormStatus } from 'react-dom';
import Button from '@/components/ui/Button';
import ButtonLoader from '@/components/ui/ButtonLoader';
import { type ComponentProps } from 'react';

type PROPS = ComponentProps<'button'>;

export function SubmitButton({ children, disabled, className }: PROPS) {
	const { pending } = useFormStatus();

	return (
		<Button type='submit' className={className} disabled={pending || disabled}>
			{pending ? <ButtonLoader /> : children}
		</Button>
	);
}
