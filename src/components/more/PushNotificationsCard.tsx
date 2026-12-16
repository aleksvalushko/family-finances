'use client';

import { useEffect, useState } from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { Switch } from '@/components/ui/Switch';
import { createClient } from '@/lib/supabase/client';
import { ReminderTimeField } from '@/components/more/ReminderTimeField';

function urlBase64ToUint8Array(base64: string) {
	const padding = '='.repeat((4 - (base64.length % 4)) % 4);
	const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'));
	return Uint8Array.from(raw, (char) => char.charCodeAt(0));
}

function isIos() {
	return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

function isStandalone() {
	return (
		window.matchMedia('(display-mode: standalone)').matches ||
		('standalone' in navigator &&
			Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
	);
}

async function saveSubscription(subscription: PushSubscription) {
	const json = subscription.toJSON();
	if (!json.endpoint || !json.keys?.p256dh || !json.keys.auth) {
		throw new Error('Пустая подписка');
	}

	const supabase = createClient();
	const {
		data: { user },
	} = await supabase.auth.getUser();
	if (!user) throw new Error('Нет сессии');

	const { error } = await supabase.from('push_subscriptions').upsert(
		{
			user_id: user.id,
			endpoint: json.endpoint,
			p256dh: json.keys.p256dh,
			auth: json.keys.auth,
		},
		{ onConflict: 'endpoint' }
	);

	if (error) throw new Error(error.message);
}

export function PushNotificationsCard({ initialTime }: { initialTime: string }) {
	const [enabled, setEnabled] = useState(false);
	const [pending, setPending] = useState(false);
	const [ready, setReady] = useState(false);
	const [unsupported, setUnsupported] = useState(false);
	const [needsInstall, setNeedsInstall] = useState(false);
	const [denied, setDenied] = useState(false);
	const [error, setError] = useState('');

	async function enablePush() {
		const key = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
		if (!key) throw new Error('Нет публичного ключа');

		const permission = await Notification.requestPermission();
		if (permission === 'denied') {
			setDenied(true);
			throw new Error('denied');
		}
		if (permission !== 'granted') throw new Error('dismissed');

		const registration = await navigator.serviceWorker.ready;
		const subscription = await registration.pushManager.subscribe({
			userVisibleOnly: true,
			applicationServerKey: urlBase64ToUint8Array(key),
		});

		try {
			await saveSubscription(subscription);
		} catch (caught) {
			await subscription.unsubscribe();
			throw caught;
		}
	}

	async function disablePush() {
		const registration = await navigator.serviceWorker.ready;
		const subscription = await registration.pushManager.getSubscription();
		const endpoint = subscription?.endpoint;

		await subscription?.unsubscribe();
		if (!endpoint) return;

		const supabase = createClient();
		const { error: deleteError } = await supabase
			.from('push_subscriptions')
			.delete()
			.eq('endpoint', endpoint);

		if (deleteError) throw new Error(deleteError.message);
	}

	async function onCheckedChange(next: boolean) {
		setError('');
		setPending(true);

		try {
			if (next) await enablePush();
			else await disablePush();
			setEnabled(next);
		} catch (caught) {
			const message = caught instanceof Error ? caught.message : '';
			if (message === 'dismissed') setError('Разрешение не выдано');
			else if (message === 'denied') setError('Уведомления запрещены в системе');
			else if (message === 'Нет публичного ключа') setError('Уведомления ещё не настроены');
			else setError(message || 'Не удалось сохранить настройку');
		} finally {
			setPending(false);
		}
	}

	useEffect(() => {
		let cancelled = false;

		(async () => {
			if (
				!('serviceWorker' in navigator) ||
				!('PushManager' in window) ||
				!('Notification' in window)
			) {
				if (!cancelled) {
					setUnsupported(true);
					setReady(true);
				}
				return;
			}

			if (isIos() && !isStandalone()) {
				if (!cancelled) {
					setNeedsInstall(true);
					setReady(true);
				}
				return;
			}

			if (Notification.permission === 'denied') {
				if (!cancelled) {
					setDenied(true);
					setReady(true);
				}
				return;
			}

			const registration = await navigator.serviceWorker.ready;
			const subscription = await registration.pushManager.getSubscription();
			if (cancelled) return;

			if (subscription && Notification.permission === 'granted') {
				try {
					await saveSubscription(subscription);
				} catch (caught) {
					if (!cancelled) {
						setError(caught instanceof Error ? caught.message : 'Не удалось сохранить подписку');
					}
				}
				if (!cancelled) setEnabled(true);
			}

			if (!cancelled) setReady(true);
		})();

		return () => {
			cancelled = true;
		};
	}, []);

	let hint =
		'Выключены. Включите, чтобы в выбранное время получать напоминание и сообщения о новых операциях семьи';
	if (unsupported) hint = 'Этот браузер не поддерживает уведомления';
	else if (needsInstall) hint = 'Установите приложение на экран Домой и откройте его оттуда';
	else if (denied)
		hint = 'Уведомления запрещены. Разрешите их в настройках телефона для приложения «Финансы»';
	else if (enabled) hint = 'Включены на этом устройстве';

	return (
		<div className='settings-card flex flex-col items-start justify-between gap-4 tablet:flex-row tablet:items-center'>
			<div className='flex flex-col items-start'>
				<SectionHeading eyebrow='Уведомления' title='На этом устройстве' />
				<p className='text-muted-fg m-[6px_0_0] text-[10px]'>{hint}</p>
				{error ? <p className='text-danger mt-2 text-[10px]'>{error}</p> : null}
			</div>
			<div className='flex items-end gap-4'>
				<Switch
					className='mb-1'
					checked={enabled}
					disabled={pending || !ready || unsupported || needsInstall || denied}
					onCheckedChange={onCheckedChange}
				/>
				<ReminderTimeField initialTime={initialTime} disabled={!enabled} />
			</div>
		</div>
	);
}
