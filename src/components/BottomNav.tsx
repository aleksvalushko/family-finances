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

export function BottomNav() {
	const pathname = usePathname();

	if (pathname.startsWith('/categories')) return null;

	return (
		<nav className='fixed inset-x-0 bottom-0 z-20'>
			<div className='bg-background border-t border-white/10'>
				<ul className='translate-y-[1px]/[2px] flex h-11'>
					{items.map(({ href, label, icon: Icon }) => {
						const active = href === '/' ? pathname === '/' : pathname.startsWith(href);

						return (
							<li key={href} className='flex-1'>
								<Link
									href={href}
									className={`flex h-full flex-col items-center justify-center gap-0.5 text-[10px] ${
										active ? 'text-button' : 'text-label'
									}`}>
									<Icon className='size-5' />
									{label}
								</Link>
							</li>
						);
					})}
				</ul>
			</div>

			{/* отдельный safe-area слой, чтобы таббар не казался "двойной высоты" */}
			<div className='bg-background h-[env(safe-area-inset-bottom)]' />
		</nav>
	);
}
