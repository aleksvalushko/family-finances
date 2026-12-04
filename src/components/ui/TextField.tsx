import { type ComponentProps, ReactNode, useId } from 'react';
import Input from '@/components/ui/Input';

type TextFieldProps = ComponentProps<'input'> & {
	label?: string;
	error?: string;
	hint?: string;
	icon?: ReactNode;
	suffix?: ReactNode;
	charactersCounter?: number[];
};

const TextField = ({
	label,
	error,
	hint,
	id,
	icon,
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
				className='text-label mb-[7px] text-[10px] font-bold tracking-[.05em]'>
				{label}
			</label>
			<div className='relative flex items-center'>
				<Input
					id={inputId}
					aria-invalid={error ? true : undefined}
					aria-describedby={message ? messageId : undefined}
					className={`${icon ? 'pr-10' : ''} ${className ?? ''}`}
					{...props}
				/>
				{charactersCounter?.length ? (
					<div className='absolute top-5 right-3 text-[8px] text-[#536276]'>{`${entered}/${all}`}</div>
				) : null}
				{icon ? (
					<div className='absolute top-1/2 right-3 flex -translate-y-1/2 items-center'>{icon}</div>
				) : null}
				{suffix ? <span className='shrink-0'>{suffix}</span> : null}
			</div>
			{message ? (
				<p
					id={messageId}
					className={error ? 'text-[12px] text-red-400' : 'text-[12px] text-white/60'}>
					{message}
				</p>
			) : null}
		</div>
	);
};

export default TextField;
