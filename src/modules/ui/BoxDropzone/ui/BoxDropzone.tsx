import { useFileUpload } from '@ui/BoxDropzone/hooks/useFileUpload';
import { ActionButtonsDropzone } from './ActionsButtonsDropzone';
import { FilePreview } from '@ui/Atoms/FilePreview/FilePreview';
import { FileSelectionDropzone } from './FileSectionDropzone';
import { DropZoneComponent } from './DropzoneComponent';
import { FileListDropzone } from './FileListDropzone';
import { HeaderDropzone } from './HeaderDropzone';
import { FilesType } from '../interfaces/dropzone.interface';
import { IAccountPatrimonyData } from 'modules/conciliations/interfaces/response/patrimony.interface';

interface ChildrenProps {
	files: File[];
	isPending: boolean;
	handleClose: () => void;
}

interface Props {
	onClose?: () => void;
	nextStep?: (files?: File[]) => void;
	maxFiles?: number;
	hideUploadButton?: boolean;
	isPending?: boolean;
	typeFile?: FilesType;
	selectedElements?: number;
	hasSkipButton?: boolean;
	variant?: 'default' | 'primary';
	isHiddenHeader?: boolean;
	elements?: IAccountPatrimonyData[];
	children?: React.ReactNode | ((props: ChildrenProps) => React.ReactNode);
	defaultValue?: File[];
	simulateUpload?: boolean;
	isUploadDocument?: boolean;
	urlDocument?: string;
	additionalActions?: React.ReactNode;
}

export const BoxDropzone = ({
	onClose,
	nextStep,
	isPending,
	maxFiles,
	selectedElements,
	hasSkipButton,
	typeFile = 'pdf',
	variant = 'default',
	elements,
	children,
	defaultValue = [],
	isHiddenHeader = false,
	simulateUpload = true,
	isUploadDocument = false,
	urlDocument,
	hideUploadButton = true,
	additionalActions
}: Props) => {
	const {
		files,
		filePdf,
		previewFile,
		fileStatuses,
		isDragActive,
		isAllCompleted,
		handleClosePreviewFile,
		handleOpenPreviewFile,
		handleRemoveFile,
		getRootProps,
		getInputProps,
		onReset,
	} = useFileUpload({
		maxFiles,
		typeFile,
		defaultValue,
		simulateUpload,
	});

	const handleClose = () => {
		onClose?.();
		onReset();
	};

	return (
		<>
		
			{previewFile && (
				<FilePreview
					open={previewFile}
					handleClose={handleClosePreviewFile}
					file={filePdf}
				/>
			)}

			{variant === 'default' && !isHiddenHeader && (
				<>
					<HeaderDropzone />
					<FileSelectionDropzone
						elements={elements}
						selectedElements={selectedElements}
						isUploadDocument={isUploadDocument}
						urlDocument={urlDocument}
					/>
				</>
			)}

			<div className='space-y-4'>
				{(files?.length === 0 || !hideUploadButton) && (
					<DropZoneComponent
						getRootProps={getRootProps}
						getInputProps={getInputProps}
						isDragActive={isDragActive}
						typeFile={typeFile}
						maxFiles={maxFiles}
						variant={variant}
						elements={elements}
						additionalActions={additionalActions}
					/>
				)}

				{files?.length > 0 && (
					<FileListDropzone
						files={files}
						fileStatuses={fileStatuses}
						isPending={isPending}
						handleOpenPreviewFile={handleOpenPreviewFile}
						handleRemoveFile={handleRemoveFile}
						typeFile={typeFile}
						simulateUpload={simulateUpload}
					/>
				)}
			</div>

			
			{variant === 'default' && !children ? (
				<ActionButtonsDropzone
					files={files}
					nextStep={nextStep}
					onClose={handleClose}
					hasSkipButton={hasSkipButton}
					isAllCompleted={isAllCompleted}
					isPending={isPending}
				/>
			) : typeof children === 'function' ? (
				children({ files, isPending: !isAllCompleted, handleClose })
			) : (
				children
			)}
		</>
	);
};
