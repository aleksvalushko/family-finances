'use client';

import { useState, useTransition } from 'react';
import { CSV, DAY, MONTH, PDF, YEAR } from '@/constants';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { parsePeriod, PERIOD, periodLabel, snap } from '@/lib/period';
import { useSearchParams } from 'next/navigation';
import Button from '@/components/ui/Button';
import { ArrowDownToLine } from 'lucide-react';
import { PeriodDayPicker } from '@/components/activity/PeriodDayPicker';
import { PeriodMonthPicker } from '@/components/activity/PeriodMonthPicker';
import { PeriodYearPicker } from '@/components/activity/PeriodYearPicker';
import { PERIOD_MODE } from '@/types';
import { exportTransactionsCsv } from '@/app/(app)/actions';
import ButtonLoader from '@/components/ui/ButtonLoader';

const FORMATS = [
	{ id: CSV, label: 'CSV' },
	{ id: PDF, label: 'PDF' },
] as const;

export function ExportDrawerForm({ closeAction }: { closeAction: () => void }) {
	const searchParams = useSearchParams();
	const periodFromUrl = parsePeriod({
		period: searchParams.get('period') ?? undefined,
		date: searchParams.get('date') ?? undefined,
	});
	const [isPending, startTransition] = useTransition();
	const [draft, setDraft] = useState<PERIOD>(periodFromUrl);
	const [format, setFormat] = useState<(typeof FORMATS)[number]['id']>(CSV);
	const [error, setError] = useState('');

	function choosePeriod() {
		startTransition(async () => {
			setError('');
			const result = await exportTransactionsCsv(snap(draft), format);

			if (!result || 'error' in result) {
				setError('Не удалось подготовить файл');
				return;
			}

			try {
				if (CSV in result && result.csv) {
					download(result.csv, result.filename, 'text/csv');
				} else if (result.base64) {
					const binary = atob(result.base64);
					const bytes = new Uint8Array(binary.length);
					for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
					download(bytes, result.filename, 'application/pdf');
				} else {
					setError('Не удалось подготовить файл');
					return;
				}
			} catch {
				setError('Не удалось скачать файл');
				return;
			}

			closeAction();
		});
	}

	function download(data: BlobPart, filename: string, type: string) {
		const file = new File([data], filename, { type });
		const href = URL.createObjectURL(file);
		const link = document.createElement('a');
		link.href = href;
		link.download = file.name;
		link.click();
		URL.revokeObjectURL(href);
	}

	return (
		<div className='flex min-h-0 flex-col px-2'>
			<div className='min-h-0 flex-1 overflow-y-auto'>
				<Tabs
					value={draft.mode}
					defaultValue={MONTH}
					onValueChange={(value) => {
						setDraft((prev) => snap({ mode: value as PERIOD_MODE, date: prev.date }));
					}}>
					<TabsList className='bg-tabs mt-[15px] h-[50px] w-full'>
						<TabsTrigger value={DAY}>День</TabsTrigger>
						<TabsTrigger value={MONTH}>Месяц</TabsTrigger>
						<TabsTrigger value={YEAR}>Год</TabsTrigger>
					</TabsList>
					<TabsContent value={DAY}>
						<PeriodDayPicker draft={draft} onChangeAction={setDraft} />
					</TabsContent>
					<TabsContent value={MONTH}>
						<PeriodMonthPicker draft={draft} onChangeAction={setDraft} />
					</TabsContent>
					<TabsContent value={YEAR}>
						<PeriodYearPicker draft={draft} onChangeAction={setDraft} />
					</TabsContent>
				</Tabs>
			</div>
			<div className='bg-tabs mt-5 flex h-[44px] w-full rounded-[14px] p-[3px]'>
				{FORMATS.map((item) => (
					<Button
						key={item.id}
						type='button'
						variant='ghost'
						className={`h-full flex-1 rounded-[11px] text-[13px] ${format === item.id ? 'bg-surface-1 text-white' : 'text-muted-fg'}`}
						onClick={() => setFormat(item.id)}>
						{item.label}
					</Button>
				))}
			</div>
			<div className='border-input-border mt-5 flex flex-row items-center justify-between gap-8 border-t-2 pt-5'>
				<div className='flex flex-col'>
					<span className='text-muted-fg text-[9px] font-bold tracking-[.12em]'>Выбрано</span>
					<span className='text-[12px]'>{periodLabel(draft).title}</span>
				</div>
				<Button type='button' className='w-[60%]' disabled={isPending} onClick={choosePeriod}>
					{isPending ? (
						<ButtonLoader />
					) : (
						<>
							Скачать <ArrowDownToLine className='size-4' />
						</>
					)}
				</Button>
			</div>
			{error ? <p className='text-danger mt-2 text-[12px]'>{error}</p> : null}
		</div>
	);
}
