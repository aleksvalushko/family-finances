import { StepHeader } from '@/components/StepHeader';

type Props = {
	step: 1 | 2 | 3;
};

export function AuthStepChrome({ step }: Props) {
	return (
		<div>
			<div className='mb-4 flex items-center gap-x-2'>
				<div className='brand-mark h-[37px] w-[37px] rounded-[12px]'>
					<span>F</span>
				</div>
				<span>Семейный бюджет</span>
			</div>
			<StepHeader step={step} />
		</div>
	);
}
