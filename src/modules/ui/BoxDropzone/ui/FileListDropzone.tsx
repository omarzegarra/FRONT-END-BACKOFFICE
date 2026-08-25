import React from 'react';
import { FileListItem } from './FileListItem';
import { FileStatus, FilesType } from '../interfaces/dropzone.interface';

interface FileListDropzoneProps {
	files: File[];
	fileStatuses: Record<string, FileStatus>;
	isPending: boolean;
	handleOpenPreviewFile: (file: File) => void;
	handleRemoveFile: (file: File) => void;
	typeFile?: FilesType;
	simulateUpload?: boolean
}

export const FileListDropzone = ({
	files,
	fileStatuses,
	isPending,
	handleOpenPreviewFile,
	handleRemoveFile,
	typeFile,
	simulateUpload,
}: FileListDropzoneProps) => {
	return (
		<ul className='space-y-4 w-full'>
			{files.map((file) => (
				<FileListItem
					key={file.name}
					file={file}
					fileStatus={fileStatuses[file.name]}
					isPending={isPending}
					onPreview={() => handleOpenPreviewFile(file)}
					onRemove={() => handleRemoveFile(file)}
					typeFile={typeFile}
					simulateUpload={simulateUpload}
				/>
			))}
		</ul>
	);
};
