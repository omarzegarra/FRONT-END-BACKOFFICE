import { ArrowBackIcon } from '@global/icons/ArrowBackIcon';
import { useRouter } from 'next/navigation';

export const ParameterizationHeader = () => {
	const router = useRouter();
	return (
		<header className='w-full'>
			<div className='flex items-center justify-center w-full relative'>
				<button
					className='text-blue-400 flex items-center gap-2 absolute left-0 font-medium -top-2 md:top-3 text-sm sm:text-base'
					onClick={() => router.back()}>
					<ArrowBackIcon />
					Anterior
				</button>

				<h1 className='text-xl sm:text-2xl font-medium pt-8 md:pt-0'>
					Parametrización
				</h1>
			</div>
		</header>
	);
};
