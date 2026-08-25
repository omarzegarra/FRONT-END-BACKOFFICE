import { CustomModal } from '@ui/CustomModal/CustomModal';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { useModalSendLetter } from './useModalSendLetter';
import { SelectedCodes } from 'modules/values/interfaces/response/custody-letter.interface';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';

interface Props {
	open: boolean;
	handleClose: () => void;
	codes: SelectedCodes;
}

export const ModalSendLetter = ({ open, handleClose, codes }: Props) => {
	const { resetStep, step, handleLetterUpload, message, isPending } =
		useModalSendLetter(codes);

	const closeModal = () => {
		resetStep();
		handleClose();
	};

	return (
		<CustomModal
			open={open}
			onClose={closeModal}>
			{step === 0 && (
				<>
					<BoxDropzone
						nextStep={handleLetterUpload}
						onClose={closeModal}
						isPending={isPending}
						maxFiles={1}
						typeFile='pdf'
					/>
				</>
			)}
			{step === 1 && (
				<>
					<LastMessage
						closeModal={closeModal}
						message={message}
					/>
				</>
			)}
		</CustomModal>
	);
};
