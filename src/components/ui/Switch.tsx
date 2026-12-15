'use client';

import { Switch as SwitchPrimitive } from '@base-ui/react/switch';
import { cn } from '@/lib/utils';

export const Switch = (
	props: SwitchPrimitive.Root.Props & {
		size?: 'sm' | 'default';
	}
) => {
	const { className, size = 'default', ...rest } = props;

	return (
		<SwitchPrimitive.Root
			className={cn(
				'data-checked:bg-brand-border data-unchecked:bg-input focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 dark:data-unchecked:bg-ring/30 peer group/switch relative inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-3 aria-invalid:ring-3 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px]',
				className
			)}
			data-size={size}
			data-slot='switch'
			{...rest}>
			<SwitchPrimitive.Thumb
				className='bg-background dark:data-unchecked:bg-foreground dark:data-checked:bg-button pointer-events-none block rounded-full ring-0 transition-transform group-data-[size=default]/switch:size-4 group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=default]/switch:data-unchecked:translate-x-0 group-data-[size=sm]/switch:data-unchecked:translate-x-0 [&:dir(rtl):is([data-checked],[data-state=checked])]:translate-x-[calc(2px_-_100%)]'
				data-slot='switch-thumb'
			/>
		</SwitchPrimitive.Root>
	);
};
