import {
	DocumentUploadIcon,
	EmptyDocumentIcon,
	EyeIcon,
	TrashIcon,
} from '@global/icons';
import { getAcceptedFileTypes, getFileType } from '@global/utils/fileUtils';
import { cn } from '@global/utils/mergeClasses';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { FilesType } from '@ui/BoxDropzone/interfaces/dropzone.interface';
import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';

export interface IFileUrlDropzoneProps {
	name: string;
	url: string;
}

interface ChildrenProps {
	files: IFileUrlDropzoneProps[];
	isPending: boolean;
	handleClose: () => void;
}

interface DropzoneDocumentsJuridicaProps {
	file?: IFileUrlDropzoneProps[];
	accept?: FilesType;
	maxFiles?: number;
	maxSize?: number;
	classNameContainerFiles?: string;
	typeFile: string;
	requirementCode: string;
	uploadedFiles?: IFileUrlDropzoneProps[];
	children?: React.ReactNode | ((props: ChildrenProps) => React.ReactNode);
	callbackDelete?: (requirementCode: string) => void;
}

export const DropzoneDocumentsJuridica: React.FC<DropzoneDocumentsJuridicaProps> = ({
	accept = 'pdf',
	maxFiles = 5,
	maxSize = 5 * 1024 * 1024,
	file = [],
	classNameContainerFiles,
	typeFile,
	requirementCode,
	uploadedFiles = [],
	children,
	callbackDelete
}) => {
	const [files, setFiles] = useState<IFileUrlDropzoneProps[]>(file);
	const [error, setError] = useState<string | null>(null);
	const [previewFile, setPreviewFile] = useState(false);
	const [urlFilePreview, setUrlFilePreview] = useState<string>('');

	const onDrop = useCallback(
		(acceptedFiles: File[], fileRejections: any[]) => {
			setError(null);

			if (fileRejections.length > 0) {
				const rejection = fileRejections[0];
				if (rejection.errors[0].code === 'file-too-large') {
					setError(
						`El archivo es demasiado grande (máx. ${maxSize / 1024 / 1024}MB)`,
					);
				} else if (rejection.errors[0].code === 'file-invalid-type') {
					setError('Tipo de archivo no soportado');
				}
				return;
			}

			if (acceptedFiles.length > maxFiles) {
				setError(`Solo se permiten hasta ${maxFiles} archivos`);
				return;
			}

			// Validar duplicados con archivos ya cargados
			const duplicateFile = acceptedFiles.find((file) =>
				uploadedFiles.some((uploaded) => uploaded.name === file.name)
			);

			if (duplicateFile) {
				setError(`El archivo ${duplicateFile.name} ya está cargado`);
				return;
			}

			const newFiles: IFileUrlDropzoneProps[] = acceptedFiles.map((file) => ({
				name: file.name,
				url: URL.createObjectURL(file),
			}));


			setFiles((prev) => [...prev, ...newFiles]);
		},
		[maxFiles, maxSize, uploadedFiles],
	);

	const removeFile = (indexToRemove: number) => {
		const newFiles = files.filter((_, index) => index !== indexToRemove);
		setFiles(newFiles);
		callbackDelete?.(requirementCode);
	};

	const onOpenPreview = (url: string) => {
		setUrlFilePreview(url);
		setPreviewFile(true);
	};

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		accept: getAcceptedFileTypes(accept),
		maxFiles,
		maxSize,
		multiple: maxFiles > 1,
	});

	const handleReset = () => {
		setFiles([]);
	};

	useEffect(() => {
		if (file && file.length > 0) {
			setFiles(file);
		}
	}, [file]);

	const formatFileSize = (bytes: number) => {
		if (bytes < 1024) return bytes + ' B';
		if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + ' KB';
		return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
	};

	return (
		<div className='w-full space-y-4'>
			{previewFile && (
				<FilePreview
					open={previewFile}
					handleClose={() => setPreviewFile(false)}
					fileUrl={urlFilePreview}
				/>
			)}

			<div
				{...getRootProps()}
				className='rounded-[10px] border border-dashed border-[#9FA4BC] min-h-[138px] flex flex-col items-center justify-center cursor-pointer hover:border-blue-400 transition-colors'>
				<input {...getInputProps()} />
				<div className='flex flex-col items-center justify-center gap-2'>
					{isDragActive ? (
						<p className='text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]'>
							Suelta {maxFiles === 1 ? 'tu archivo' : 'tus archivos'} aquí
						</p>
					) : (
						<>
							<DocumentUploadIcon className='text-blue-400 text-[25px]' />
							<p className='text-center font-medium text-[20px] text-blue-400 mt-[10px] mb-[5px]'>
								Arrastra o sube{' '}
								{maxFiles === 1 ? 'tu archivo' : 'tus archivos'}
							</p>
							<span className='text-gray-250 font-normal text-xs'>
								Aceptamos solo {getFileType(accept)}
							</span>
						</>
					)}
				</div>
			</div>

			{error && <p className='mt-1 text-sm text-red-600'>{error}</p>}

			{files.length > 0 && (
				<ul
					className={cn(
						'space-y-2',
						classNameContainerFiles,
					)}>
					{files.map((fileItem, index) => (
						<li
							key={index}
							className='bg-blue-50 border border-blue-100 p-3 rounded-md'>
							<div className='flex items-center gap-x-4 mb-2'>
								<EmptyDocumentIcon className='text-[37px] text-blue-500' />
								<div className='flex-1'>
									<span className='text-sm text-gray-800 font-medium truncate overflow-hidden whitespace-nowrap text-ellipsis'>
										{fileItem.name}
									</span>
								</div>
								<div className='flex items-center gap-x-2 flex-shrink-0'>
									<button
										type='button'
										onClick={() => onOpenPreview(fileItem.url)}
										className='hover:bg-blue-100 p-2 rounded-lg transition-colors'>
										<EyeIcon className='text-blue-500 text-xl' />
									</button>

									<button
										className='p-2 flex items-center justify-center rounded-lg hover:bg-red-50 transition-colors'
										type='button'
										onClick={() => removeFile(index)}>
										<TrashIcon className='text-red-500 text-lg' />
									</button>
								</div>
							</div>
						</li>
					))}
				</ul>
			)}

			{typeof children === 'function'
				? children({ files, isPending: false, handleClose: handleReset })
				: children}
		</div>
	);
};
