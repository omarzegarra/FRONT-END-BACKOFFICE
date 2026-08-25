import { FolderAddIcon } from '@global/icons';
import React from 'react';

interface Props {
	onEdit?: () => void;
	onUpload?: () => void;
	onDelete?: () => void;
}

export const RowEditActions = ({ onDelete, onEdit, onUpload }: Props) => {
	return (
		<div className='flex items-center justify-center gap-8'>
			<div className='flex flex-col items-center justify-center gap-y-[10px] font-medium'>
				<button
					onClick={onUpload}
					type='button'
					className='w-11 h-11 bg-blue-300 flex items-center justify-center rounded-[10px]'>
					<FolderAddIcon className='text-white text-2xl' />
				</button>
				Cargar
			</div>

			<button
				className='underline uppercase'
				type='button'
				onClick={onEdit}>
				editar
			</button>
			<button
				className='underline uppercase'
				onClick={onDelete}
				type='button'>
				anular
			</button>
		</div>
	);
};
