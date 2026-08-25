import { EmptyDocumentIcon } from '@global/icons';
import { RenderFileActions } from './RenderFileActions';
import { FileStatus, FilesType } from '../interfaces/dropzone.interface';

interface FileListItemProps {
	file: File;
	fileStatus: FileStatus;
	isPending: boolean;
	onPreview: () => void;
	onRemove: () => void;
	typeFile?: FilesType;
	simulateUpload?: boolean;
}

export const FileListItem = ({
	file,
	fileStatus,
	isPending,
	onPreview,
	onRemove,
	typeFile,
	simulateUpload = true,
}: FileListItemProps) => {
	let itemClassName = `
		flex ${
			!fileStatus?.completed && simulateUpload
				? 'flex-col'
				: 'flex-row justify-between'
		} gap-x-4 rounded-[10px] border border-[#9FA4BC] px-5 py-[21px]`;

	return (
		<li className={itemClassName}>
			<div className='flex items-center gap-x-4'>
				<EmptyDocumentIcon className='text-[37px] text-blue-200' />
				<div className='flex flex-col font-normal min-w-0 flex-1 lg:max-w-[233px]'>
					<span className='text-sm text-blue-400 truncate overflow-hidden whitespace-nowrap text-ellipsis lg:text-lg'>
						{file.name}
					</span>
					<span className='text-xs text-gray-250'>{file.size} kb</span>
				</div>
			</div>

			<RenderFileActions
				fileStatus={fileStatus}
				isPending={isPending}
				onPreview={onPreview}
				onRemove={onRemove}
				typeFile={typeFile}
				simulateUpload={simulateUpload}
			/>
		</li>
	);
};
