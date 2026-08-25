import { DropzoneInputProps, DropzoneRootProps } from 'react-dropzone/.';
import { RenderDropZoneContent } from './RenderDropzoneContent';
import { FilesType } from '../interfaces/dropzone.interface';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';

interface DropZoneComponentProps {
	getRootProps: <T extends DropzoneRootProps>(props?: T) => T;
	getInputProps: <T extends DropzoneInputProps>(props?: T) => T;
	isDragActive: boolean;
	typeFile: FilesType;
	maxFiles?: number;
	variant?: 'default' | 'primary';
	elements?: IAccountPatrimonyData[];
	additionalActions?: React.ReactNode;
}

export const DropZoneComponent = ({
	getRootProps,
	getInputProps,
	isDragActive,
	typeFile,
	maxFiles,
	variant = 'default',
	elements,
	additionalActions
}: DropZoneComponentProps) => {
	return (
		<div className='text-blue-400'>
			<div
				{...getRootProps()}
				className='rounded-[10px] border border-dashed border-[#9FA4BC] min-h-[138px] flex flex-col items-center justify-center'>
				<input {...getInputProps()} />
				<RenderDropZoneContent
					maxFiles={maxFiles}
					typeFile={typeFile}
					variant={variant}
					isDragActive={isDragActive}
					elements={elements}
					additionalActions={additionalActions}
				/>
			</div>
		</div>
	);
};
