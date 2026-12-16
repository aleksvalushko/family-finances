/// <reference lib="esnext" />
/// <reference lib="webworker" />
import { defaultCache } from '@serwist/next/worker';
import type { PrecacheEntry, SerwistGlobalConfig } from 'serwist';
import { NetworkOnly, Serwist } from 'serwist';

declare global {
	interface WorkerGlobalScope extends SerwistGlobalConfig {
		__SW_MANIFEST: (PrecacheEntry | string)[] | undefined;
	}
}

declare const self: ServiceWorkerGlobalScope;

const serwist = new Serwist({
	precacheEntries: self.__SW_MANIFEST,
	skipWaiting: true,
	clientsClaim: true,
	navigationPreload: true,
	runtimeCaching: [
		{
			matcher: ({ url }) => url.hostname.endsWith('supabase.co'),
			handler: new NetworkOnly(),
		},
		...defaultCache,
	],
});

serwist.addEventListeners();

self.addEventListener('push', (event) => {
	const data = event.data?.json() ?? {};

	event.waitUntil(
		self.registration.showNotification(data.title ?? 'Семейные финансы', {
			body: data.body ?? '',
			icon: '/icons/icon-192.png',
			tag: data.tag,
			data: { url: data.url ?? '/' },
		})
	);
});

self.addEventListener('notificationclick', (event) => {
	event.notification.close();
	const url = new URL(event.notification.data?.url ?? '/', self.location.origin).href;

	event.waitUntil(
		self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
			const open = clients.find((client) => client.url.startsWith(self.location.origin));
			if (open) {
				open.navigate(url);
				return open.focus();
			}
			return self.clients.openWindow(url);
		})
	);
});
