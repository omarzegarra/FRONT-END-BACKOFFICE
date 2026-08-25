import { UndoIcon } from '@global/icons';

export const BackButtonEditForm = ({ onClick }: { onClick: () => void }) => {
	return (
		<div
			className='absolute min-[770px]:-top-14 right-0 flex items-end gap-2'
			onClick={onClick}>
			<UndoIcon />
			<button className='text-sm'>Regresar</button>
		</div>
	);
};
