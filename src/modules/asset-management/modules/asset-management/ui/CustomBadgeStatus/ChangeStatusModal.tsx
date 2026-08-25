import { MessageQuestionIcon } from '@global/icons/MessageQuestionIcon';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	confirmStatusChange: () => void;
	showConfirmationModal: {
		open: boolean;
		closeModal: () => void;
		openModal: () => void;
	};
}

export const ChangeStatusModal = ({
	confirmStatusChange,
	showConfirmationModal,
}: Props) => {
	return (
		<CustomModal
			open={showConfirmationModal.open}
			onClose={showConfirmationModal.closeModal}>
			<div className='flex flex-col items-center gap-4 text-blue-400 pt-10'>
				<div className='space-y-4 text-center'>
					<MessageQuestionIcon className='text-6xl sm:text-8xl' />

					<h3 className='font-medium text-2xl lg:text-3xl mb-4'>
						¿Estás seguro de cambiar el estado?
					</h3>

					<p className='px-4 text-sm lg:text-base'>
						Estás a punto de cambiar el estado de este registro. ¿Deseas
						continuar?
					</p>
				</div>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						variant='outline'
						onClick={showConfirmationModal.closeModal}>
						Cancelar
					</CustomButton>
					<CustomButton onClick={confirmStatusChange}>Confirmar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
