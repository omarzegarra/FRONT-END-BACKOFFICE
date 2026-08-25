import {
	CloudUploadIcon,
	DocumentUploadIcon,
	FolderAddIcon,
} from '@global/icons';
import { FilesType } from '../interfaces/dropzone.interface';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';

interface RenderDropZoneContentProps {
	isDragActive: boolean;
	typeFile: FilesType;
	maxFiles?: number;
	variant?: 'default' | 'primary';
	elements?: IAccountPatrimonyData[];
	additionalActions?: React.ReactNode;
}

export const RenderDropZoneContent = ({
	isDragActive,
	typeFile,
	maxFiles,
	variant = 'default',
	elements,
	additionalActions
}: RenderDropZoneContentProps) => {
	if (isDragActive) {
		return (
			<p className='text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]'>
				Suelta {maxFiles === 1 ? 'tu archivo' : 'tus archivos'} aquí
			</p>
		);
	}

	return (
		<>
			{variant === 'default' ? (
				<div className='flex flex-col items-center py-4'>
					<DocumentUploadIcon className='text-blue-400 text-[25px]' />
					<p className='text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]'>
						Arrastra o sube {maxFiles === 1 ? 'tu archivo' : 'tus archivos'}
					</p>
					<span className='text-gray-250 font-normal text-xs'>
						Aceptamos solo{' '}
						{typeFile === 'pdf'
							? 'PDF'
							: typeFile === 'xlsx'
							? 'XLSX'
							: typeFile === 'pdf,docx'
							? 'PDF y Word'
							: 'PDF, Word y Excel'}
					</span>
					{additionalActions && additionalActions}
				</div>
			) : (
				<div className='p-4 sm:p-8 space-y-4'>
					<div className='p-4 sm:p-8 rounded-lg border-blue-400 border-2 bg-white flex flex-col gap-4 justify-center items-center text-center'>
						<CloudUploadIcon className='size-16' />

						<p className='text-slate-500 text-sm sm:text-base'>
							Arrastra un archivo para subirlo o haz clic para buscarlo. Máx.
							120mb
						</p>

						<div className='flex flex-col'>
							<span className='text-gray-250 font-normal text-xs'>
								Aceptamos solo{' '}
								{typeFile === 'pdf'
									? 'PDF'
									: typeFile === 'xlsx'
									? 'XLSX'
									: 'PDF, Word y Excel'}
							</span>

							{elements && (
								<span className='text-gray-250 font-normal text-xs'>
									<strong>Nota:</strong> Es necesario completar el paso 1 antes
									de continuar.
								</span>
							)}
						</div>
					</div>

					{elements && (
						<button className='w-full bg-[#74C947] p-4 text-white rounded-lg font-medium md:text-lg flex items-center gap-4 justify-center text-sm sm:text-base'>
							<FolderAddIcon />
							Examinar
						</button>
					)}
				</div>
			)}
		</>
	);
};
