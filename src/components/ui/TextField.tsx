import { type ComponentProps, ReactNode, useId } from 'react';
import Input from '@/components/ui/Input';

type TextFieldProps = ComponentProps<'input'> & {
	label?: string;
	error?: string;
	hint?: string;
	icon?: ReactNode;
	leftIcon?: ReactNode;
	suffix?: ReactNode;
	charactersCounter?: number[];
};

const TextField = ({
	label,
	error,
	hint,
	id,
	icon,
	leftIcon,
	suffix,
	charactersCounter,
	className,
	...props
}: TextFieldProps) => {
	const autoId = useId();
	const inputId = id ?? autoId;
	const messageId = `${inputId}-message`;
	const message = error ?? hint;
	const [entered, all] = charactersCounter ?? [];

	return (
		<div className='flex w-full flex-col'>
			<label
				htmlFor={inputId}
				className='text-label mb-[5px] text-[11px] font-bold tracking-[.05em]'>
				{label}
			</label>
			<div className='relative flex items-center'>
				<Input
					id={inputId}
					aria-invalid={error ? true : undefined}
					aria-describedby={message ? messageId : undefined}
					className={`${icon ? 'pr-10' : ''} ${leftIcon ? 'pl-9' : ''} ${className ?? ''}`}
					{...props}
				/>
				{charactersCounter?.length ? (
					<div className='text-muted-fg absolute top-5 right-3 text-[8px]'>{`${entered}/${all}`}</div>
				) : null}
				{leftIcon ? (
					<div className='absolute top-1/2 left-3 flex -translate-y-1/2 items-center'>
						{leftIcon}
					</div>
				) : null}
				{icon ? (
					<div className='absolute top-1/2 right-3 flex -translate-y-1/2 items-center'>{icon}</div>
				) : null}
				{suffix ? <span className='shrink-0'>{suffix}</span> : null}
			</div>
			{message ? (
				<p
					id={messageId}
					className={`mt-1 ${error ? 'text-danger text-[10px]' : 'text-[10px] text-white/60'}`}>
					{message}
				</p>
			) : null}
		</div>
	);
};

export default TextField;
