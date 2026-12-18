'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, ChartNoAxesCombined, SquareChartGantt, Ellipsis } from 'lucide-react';

const items = [
	{ href: '/', label: 'Главная', icon: House },
	{ href: '/activity', label: 'Активность', icon: ChartNoAxesCombined },
	{ href: '/budget', label: 'Бюджет', icon: SquareChartGantt },
	{ href: '/more', label: 'Еще', icon: Ellipsis },
];

export function AppNav() {
	const pathname = usePathname();

	if (pathname.startsWith('/categories')) return null;

	return (
		<nav className='tablet:inset-y-0 tablet:left-0 tablet:right-auto tablet:w-[calc(92px+env(safe-area-inset-left,0px))] tablet:border-t-0 tablet:border-r fixed inset-x-0 bottom-0 z-20 border-white/10'>
			<div className='bg-background tablet:flex tablet:h-full tablet:flex-col tablet:border-t-0 tablet:pl-[env(safe-area-inset-left,0px)] tablet:pb-[env(safe-area-inset-bottom,0px)] border-t border-white/10'>
				<div className='brand-mark tablet:flex mx-auto mt-6 hidden h-10 w-10 rounded-[12px]'>
					<span>F</span>
				</div>
				<ul className='tablet:flex tablet:min-h-0 tablet:flex-1 tablet:flex-col tablet:items-center tablet:justify-center tablet:gap-3 tablet:px-3 flex h-14'>
					{items.map(({ href, label, icon: Icon }) => {
						const active = href === '/' ? pathname === '/' : pathname.startsWith(href);

						return (
							<li key={href} className='tablet:w-full tablet:flex-none flex-1'>
								<Link
									href={href}
									className={`tablet:gap-1 tablet:rounded-[16px] tablet:border tablet:px-2 tablet:py-2.5 active:bg-button/10 flex h-full w-full flex-col items-center justify-center gap-0.5 text-[10px] leading-none transition-transform active:scale-[0.97] ${
										active
											? 'text-button tablet:border-transparent tablet:bg-button/10'
											: 'text-label tablet:border-transparent'
									}`}>
									<Icon className='size-5 shrink-0' />
									<span className='text-center'>{label}</span>
								</Link>
							</li>
						);
					})}
				</ul>
			</div>
			<div className='bg-background tablet:hidden h-[34px]' />
		</nav>
	);
}
