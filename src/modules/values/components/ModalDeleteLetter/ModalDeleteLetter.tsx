import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface ModalDeleteLetterProps {
	handleDeleteLetter: () => void;
	onClose: () => void;
	open: boolean;
}

export const ModalDeleteLetter = ({
	handleDeleteLetter,
	onClose,
	open,
}: ModalDeleteLetterProps) => {
	return (
		<CustomModal open={open} onClose={onClose}>
			<ConfirmationModal
				handleNextStep={handleDeleteLetter}
				handlePrevStep={onClose}
				message='¿Estas seguro de eliminar esta carta?'
			/>
		</CustomModal>
	);
};
