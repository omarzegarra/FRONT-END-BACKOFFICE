import { MessageTextIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	onClose: () => void;
	onConfirm: () => void;
	open: boolean;
}

export const ModalAlertCloseMD = ({ onClose, onConfirm, open }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex flex-col items-center gap-4 text-blue-400 mt-5'>
				<div className='space-y-4 text-center'>
					<MessageTextIcon className='size-16 text-blue-200' />

					<h3 className='text-3xl font-bold'>
						¿Deseas cerrar esta conversación?
					</h3>

					<p className='text-base'>
						Al cerrar esta conversación, no podrás enviar más mensajes. El
						cliente tampoco podrá continuar esta interacción.
					</p>
				</div>

				<div className='grid sm:grid-cols-2 gap-4 w-full'>
					<CustomButton
						type='button'
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='button'
						variant='primary'
						onClick={onConfirm}>
						Cerrar conversación
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
