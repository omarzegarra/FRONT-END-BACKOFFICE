import { CloudUploadIcon } from '@global/icons';
import { downloadFile } from '@global/utils/donwloadFile.util';
import { ArrowRightIcon } from '@mui/x-date-pickers';

interface Props {
	nextStep?: () => void;
}

export const DowloadExcelStep = ({ nextStep }: Props) => {
	return (
		<div className='py-12 w-full flex-1 flex flex-col items-center gap-4 max-w-xl mx-auto justify-between px-5'>
			<article className='space-y-8'>
				<h2 className='text-center text-base sm:text-lg md:text-xl font-medium'>
					Para obtener la data de saldos acreedores y deudoras use el EXCEL de
					trabajo.
				</h2>

				<div className='w-full h-52 p-5 border-2 border-[#0A3D8D] border-dashed rounded-lg'>
					<div className='border-[#0A3D8D] border-2 rounded-lg h-full flex items-center justify-center flex-col gap-4'>
						<CloudUploadIcon fontSize='large' />
						<button
							onClick={() =>
								downloadFile(
									'/files/plantilla-conasev.xlsx',
									'plantilla-conasev.xlsx',
								)
							}
							className='text-blue-200 underline text-sm sm:text-base'>
							Descargar EXCEL aquí
						</button>
					</div>
				</div>
			</article>

			<button
				className='bg-blue-200 px-10 py-4 text-white rounded-lg inline-flex gap-2 items-center justify-center text-base sm:text-xl'
				onClick={nextStep}>
				Continuar <ArrowRightIcon />
			</button>
		</div>
	);
};
