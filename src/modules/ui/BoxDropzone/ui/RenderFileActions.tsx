import { EyeIcon, TrashIcon } from '@global/icons';
import { LinearProgress } from '@mui/material';
import { FileStatus, FilesType } from '../interfaces/dropzone.interface';

interface RenderFileActionsProps {
	fileStatus: FileStatus;
	isPending: boolean;
	onPreview: () => void;
	onRemove: () => void;
	typeFile?: FilesType;
	filePdf?: File;
	simulateUpload?: boolean;
}

export const RenderFileActions = ({
	fileStatus,
	isPending,
	onPreview,
	onRemove,
	typeFile,
	simulateUpload,
}: RenderFileActionsProps) => {
	if (!fileStatus?.completed && simulateUpload) {
		return (
			<div className='relative w-full'>
				<span className='text-blue-500 font-medium text-sm text-end block'>
					{fileStatus?.progress}%
				</span>
				<LinearProgress
					variant='determinate'
					value={fileStatus?.progress}
				/>
			</div>
		);
	}

	return (
		<div className='flex items-center gap-x-5 justify-end lg:justify-center'>
			{typeFile === 'pdf' || typeFile === 'pdf,docx' && (
				<button
					disabled={isPending}
					onClick={onPreview}>
					<EyeIcon className='text-blue-200 text-xl lg:text-[31px]' />
				</button>
			)}
			<button
				className='bg-[#FDE6E6] w-[30px] h-[30px] flex items-center justify-center rounded-[10px] lg:w-[47px] lg:h-[47px]'
				disabled={isPending}
				onClick={onRemove}>
				<TrashIcon className='text-red-100 text-2xl lg:text-[37px]' />
			</button>
		</div>
	);
};
