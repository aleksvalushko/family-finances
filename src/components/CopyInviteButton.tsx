'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import Button from '@/components/ui/Button';

export function CopyInviteButton({ code }: { code: string }) {
	const [copied, setCopied] = useState(false);

	const onCopy = async () => {
		if (!code || copied) return;
		try {
			await navigator.clipboard.writeText(code);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error('Не удалось скопировать:', err);
		}
	};

	return (
		<Button
			type='button'
			variant='ghost'
			onClick={onCopy}
			className='invite-code-copy-button text-button bg-button/10 flex w-fit items-center justify-between'>
			{copied ? <Check className='size-4' /> : <Copy className='size-4' />}
			{copied ? 'Скопировано' : 'Копировать'}
		</Button>
	);
}
