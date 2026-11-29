import { ReactNode } from 'react';

export default function AuthLayout({ children }: { children: ReactNode }) {
	return (
		<div className='flex min-h-[100dvh] flex-col px-[22px] pt-[max(28px,env(safe-area-inset-top))] pb-[max(34px,env(safe-area-inset-bottom))]'>
			<div className='flex w-full flex-1 flex-col'>{children}</div>
		</div>
	);
}
