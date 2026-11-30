import type { Metadata, Viewport } from 'next';
import { Nunito } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { SerwistProvider } from '@serwist/next/react';

const nunito = Nunito({
	subsets: ['latin', 'cyrillic'],
	display: 'swap',
	fallback: ['Segoe UI', 'Arial', 'sans-serif'],
	variable: '--font-nunito',
});

export const viewport: Viewport = {
	width: 'device-width',
	initialScale: 1,
	viewportFit: 'cover',
	themeColor: '#08111e',
	maximumScale: 1,
	userScalable: false,
};

export const metadata: Metadata = {
	title: 'Семейные финансы',
	description: 'Семейный учёт доходов и расходов',
	applicationName: 'Семейные финансы',
	appleWebApp: {
		capable: true,
		title: 'Финансы',
		statusBarStyle: 'black',
	},
	icons: {
		icon: [
			{ url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
			{ url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
		],
		apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
	},
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html
			lang='ru'
			className={cn(
				'dark',
				'h-full',
				'antialiased',
				nunito.variable,
				nunito.className,
				'font-sans'
			)}>
			<body className='flex min-h-full flex-col'>
				<div className='ios-status-fill' aria-hidden='true' />
				<SerwistProvider swUrl='/sw.js' disable={process.env.NODE_ENV === 'development'}>
					{children}
				</SerwistProvider>
			</body>
		</html>
	);
}
