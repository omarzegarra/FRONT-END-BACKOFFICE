import { useRouter } from 'next/navigation';
import { PreEvaluationForm } from './PreEvaluationForm';
import { ArrowBackIcon } from '@global/icons/ArrowBackIcon';

export const PreEvaluationHeader = () => {
	const router = useRouter();
	return (
		<header className='w-full flex flex-col gap-8'>
			<div className='flex items-center justify-center w-full relative'>
				<button
					className='text-blue-400 flex items-center gap-2 absolute left-0 font-medium -top-2 md:top-3 text-sm sm:text-base'
					onClick={() => router.back()}>
					<ArrowBackIcon />
					Anterior
				</button>

				<h1 className='text-2xl sm:text-3xl font-medium pt-8 md:pt-0'>
					Nueva Pre Evaluación
				</h1>
			</div>

			<PreEvaluationForm />
		</header>
	);
};
