import { useModalReports } from './useModalReports';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { LastMessage } from '../../../ui/Atoms/LastMessage/LastMessage';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { ICustodyLetter } from '../../interfaces/response/custody-letter.interface';
import { LetterInstructionMapper } from 'modules/values/interfaces/response/register-letter-instruction.interface';

interface Props {
	open: boolean;
	handleClose: () => void;
	data: ICustodyLetter | LetterInstructionMapper;
}

export const ModalReports = ({ handleClose, open, data }: Props) => {
	const { handleSendReport, resetStep, step, isPending } =
		useModalReports(data);

	const closeModal = () => {
		handleClose();
		resetStep();
	};

	return (
		<CustomModal
			open={open}
			onClose={closeModal}>
			{step === 0 && (
				<ConfirmationModal
					handleNextStep={handleSendReport}
					isPending={isPending}
					handlePrevStep={closeModal}
					message='¿Estás seguro deseas informar esta sección?'
				/>
			)}
			{step === 1 && (
				<LastMessage
					closeModal={closeModal}
					message='La sección seleccionada ha sido informada al área correspondiente'
				/>
			)}
		</CustomModal>
	);
};
