import { formatTranferFileNames } from 'modules/conciliations/adapter/format-data-tranfer-account';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';
import { hasExtensionXls } from 'modules/conciliations/utils/hasExtensionXls';

export const FileSelectionDropzone = ({
	selectedElements,
	elements,
	isUploadDocument,
	urlDocument,
	label
}: {
	selectedElements: number;
	elements: IAccountPatrimonyData[];
	isUploadDocument: boolean;
	urlDocument: string;
	label?: string
}) => {
	return (
		<div className='flex flex-col my-5'>
			<div className="flex justify-between items-center">
				<p className='font-medium text-sm text-blue-400 lg:text-base'>
					{label || "Seleccione la carpeta para guardar su archivo"}
				</p>
				{ isUploadDocument?
					<a
						href={urlDocument}
						download
						className="text-sm text-blue-500 hover:underline"
					>
						Descargue aquí el formato
					</a>: <></>
				}
				
			</div>

			{selectedElements && (
				<div>
					<span className='text-[#44B200] font-medium'>
						Considerar el límite:{' '}
						{selectedElements === 1
							? 'solo se admite 1 archivo'
							: `se admiten varios archivos dada carga masiva.`}
					</span>

					{hasExtensionXls(elements) && (
						<span className='text-sm text-blue-400 lg:text-base block font-medium'>
							Se esperan los siguientes archivos:{' '}
							{formatTranferFileNames(elements)}
						</span>
					)}
				</div>
			)}
		</div>
	);
};