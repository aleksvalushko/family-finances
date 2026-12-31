import React, { type ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';
import { cva, VariantProps } from 'class-variance-authority';

const buttonVariants = cva(
	'inline-flex cursor-pointer touch-manipulation items-center gap-[7px] transition-transform duration-100 select-none active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50',
	{
		variants: {
			variant: {
				default:
					'justify-center rounded-[15px] bg-button text-[13px] font-extrabold text-black shadow-button-sm disabled:bg-surface-2 disabled:text-muted-fg disabled:shadow-none hover:bg-button/80',
				ghost:
					// остальное прозрачное: ячейки сетки, стрелки, «удалить», «добавить лимит», keypad
					'justify-center rounded-[15px] bg-transparent text-[13px] font-extrabold text-foreground shadow-none hover:bg-surface-2',
				soft:
					// analytics (и похожие «кнопки-карточки» с контентом слева и стрелкой справа)
					'justify-between rounded-[18px] bg-transparent text-foreground shadow-none',
				delete:
					// кнопка удаления для диалогового окна
					'justify-center rounded-[18px] bg-danger text-foreground text-[13px] shadow-none hover:bg-danger/80',
			},
			size: {
				default: 'h-[52px] w-full px-[17px]',
				icon: 'size-8 w-auto rounded-[10px] p-0',
				auto: 'h-auto w-full',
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
