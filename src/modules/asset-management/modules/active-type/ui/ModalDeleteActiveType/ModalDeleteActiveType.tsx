import { ForbiddenIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onClose: () => void;
	onConfirm?: () => Promise<void>;
}

export const ModalDeleteActiveType = ({ onClose, open, onConfirm }: Props) => {
	return (
		<CustomModal
			onClose={onClose}
			open={open}>
			<div className='flex flex-col items-center justify-center gap-4 text-blue-400 text-center px-12 pt-12 pb-12 pr-12'>
				<ForbiddenIcon
					fill='#FF0000'
					className='text-6xl'
				/>

				<h3 className='font-medium text-2xl lg:text-3xl'>
					¿Estás seguro de eliminar este registro?
				</h3>

				<p>Estás a punto de eliminar este registro. ¿Deseas continuar?</p>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton onClick={onConfirm}>Eliminar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
