import { ReactNode } from 'react';

type Props = {
	header: ReactNode;
	appDescription: ReactNode;
	form?: ReactNode;
	pinForm?: boolean;
};

export function AuthPage({ header, appDescription, form, pinForm = false }: Props) {
	return (
		<div className='auth-page'>
			{header}

			{/* mobile */}
			<div
				className={
					pinForm
						? 'tablet:hidden flex min-h-0 flex-1 flex-col justify-between gap-6 overflow-y-auto pt-6'
						: 'tablet:hidden flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-6'
				}>
				{appDescription}
				<div className='w-full shrink-0'>{form}</div>
			</div>

			{/* tablet+ */}
			<div className='tablet:grid hidden min-h-0 flex-1 grid-cols-[minmax(280px,1fr)_minmax(320px,440px)] items-center gap-10'>
				<div className='flex flex-col justify-center'>{appDescription}</div>
				<div className='auth-panel'>{form}</div>
			</div>
		</div>
	);
}
