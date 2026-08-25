import { useModalInvoices } from './useModalInvoices';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { SelectedCodes } from 'modules/values/interfaces/response/custody-letter.interface';


interface Props {
	open: boolean;
	handleClose: () => void;
	codes: SelectedCodes;
}

export const ModalInvoices = ({ handleClose, open, codes }: Props) => {
	const { handleInvoiceUpload, resetStep, step, message, isPending } =
		useModalInvoices(codes);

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
						nextStep={handleInvoiceUpload}
						onClose={closeModal}
						isPending={isPending}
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
