export const HeaderStaticSteps = ({ title }: { title: string }) => {
	return (
		<header className='flex flex-col gap-4 sm:gap-6 sm:items-center justify-center'>
			<h1 className='text-2xl font-medium'>{title}</h1>
			<div className='grid grid-cols-5 gap-2'>
				<span className='h-2 bg-[#14205B] w-12 sm:w-16 rounded-full'></span>
				<span className='h-2 bg-[#D2E3F6] w-12 sm:w-16 rounded-full'></span>
				<span className='h-2 bg-[#D2E3F6] w-12 sm:w-16 rounded-full'></span>
				<span className='h-2 bg-[#D2E3F6] w-12 sm:w-16 rounded-full'></span>
				<span className='h-2 bg-[#D2E3F6] w-12 sm:w-16 rounded-full'></span>
			</div>
		</header>
	);
};
