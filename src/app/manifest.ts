import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: 'Семейные финансы',
		short_name: 'Финансы',
		description: 'Семейный учёт доходов и расходов',
		start_url: '/',
		display: 'standalone',
		background_color: '#08111e',
		theme_color: '#08111e',
		orientation: 'portrait',
		lang: 'ru',
		icons: [
			{
				src: '/icons/icon-192.png',
				sizes: '192x192',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/icons/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'any',
			},
			{
				src: '/icons/icon-512.png',
				sizes: '512x512',
				type: 'image/png',
				purpose: 'maskable',
			},
		],
	};
}
