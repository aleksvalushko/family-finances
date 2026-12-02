import React, { type ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';
import { cva, VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
	'inline-flex cursor-pointer items-center justify-center gap-[7px] rounded-[15px] text-[13px] font-extrabold disabled:cursor-not-allowed disabled:opacity-50',
	{
		variants: {
			variant: {
				default:
					'bg-button text-black shadow-[0_9px_24px_#2dd4bf2e] disabled:bg-[#253442] disabled:text-[#647386] disabled:shadow-none',
				ghost: 'bg-transparent text-foreground shadow-none hover:bg-muted',
			},
			size: {
				default: 'h-[52px] w-full px-[17px]',
				icon: 'size-8 w-auto rounded-[10px] p-0',
			},
		},
		defaultVariants: {
			variant: 'default',
			size: 'default',
		},
	}
);

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>;

const Button = ({ className, type = 'button', variant, size, ...props }: ButtonProps) => {
	return (
		<button
			{...props}
			type={type}
			className={twMerge(buttonVariants({ variant, size }), className)}
		/>
	);
};
export { buttonVariants };
export default Button;
