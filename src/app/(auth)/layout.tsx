import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
	return (
		<div className='flex min-h-[100dvh] flex-col items-center px-[22px] pt-[max(28px,env(safe-area-inset-top))] pb-[max(34px,env(safe-area-inset-bottom))]'>
			<div className='flex w-full max-w-[1300px] flex-1 flex-col'>{children}</div>
		</div>
	);
}
