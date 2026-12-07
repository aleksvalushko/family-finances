import { ReactNode } from 'react';

type Props = {
	eyebrow: ReactNode;
	title: string;
	action?: ReactNode;
};

export function SectionHeading({ eyebrow, title, action }: Props) {
	return (
		<div className='flex w-full shrink-0 items-end justify-between'>
			<div className='flex flex-col justify-start'>
				<p className='eyebrow items-start'>{eyebrow}</p>
				<h1 className='text-[19px] tracking-[-.03em]'>{title}</h1>
			</div>
			{action}
		</div>
	);
}
