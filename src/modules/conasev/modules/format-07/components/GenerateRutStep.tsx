import { ArrowRightIcon } from '@mui/x-date-pickers';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { useGenerateRut } from '../hooks/useGenerateRut';

interface Props {
	nextStep: () => void;
}

export const GenerateRutStep = ({ nextStep }: Props) => {
	const { handleGenerateRut, isPendingGenerate } = useGenerateRut(nextStep);

	return (
		<div className='w-full relative flex-1 flex items-center flex-col justify-between py-8 px-4 gap-8'>
			<h2 className='text-center text-xl font-medium'>
				Generar Archivo de Texto para Formato 07
			</h2>

			<div className='w-full max-w-[600px] flex-1 flex items-center flex-col justify-between'>
				<BoxDropzone
					variant='primary'
					maxFiles={1}
					typeFile='xlsx'>
					{({ files, isPending }) => (
						<button
							className='bg-blue-200 px-10 py-4 text-white rounded-lg inline-flex gap-2 items-center justify-center text-base sm:text-xl w-full sm:w-fit disabled:bg-blue-200/40'
							onClick={() => handleGenerateRut(files[0])}
							disabled={isPending || !files.length || isPendingGenerate}>
							Continuar <ArrowRightIcon />
						</button>
					)}
				</BoxDropzone>
			</div>
		</div>
	);
};
