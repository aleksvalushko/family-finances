export default function Loading() {
	return (
		<div className='flex flex-1 flex-col gap-4 px-4 pt-2'>
			<div className='bg-background/80 h-8 w-40 animate-pulse rounded-lg' />
			<div className='bg-background/80 h-52 w-full animate-pulse rounded-[26px]' />
			<div className='bg-background/80 h-16 w-full animate-pulse rounded-2xl' />
			<div className='bg-background/80 h-16 w-full animate-pulse rounded-2xl' />
		</div>
	);
}
