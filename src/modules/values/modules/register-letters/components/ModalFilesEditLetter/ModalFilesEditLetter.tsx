'use client';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { useModalFilesEditLetter } from './useModalFilesEditLetter';
import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { SelectedCodes } from 'modules/values/interfaces/response/custody-letter.interface';

interface Props {
	open: boolean;
	onClose: () => void;
	codes: SelectedCodes;
}

export const ModalFilesEditLetter = ({
	open,
	onClose: handleClose,
	codes,
}: Props) => {
	const {
		resetStep,
		step,
		handlePrevStep,
		handleFileChange,
		handleLetterUpload,
		isPending
	} = useModalFilesEditLetter(codes);

	const onClose = () => {
		handleClose();
		resetStep();
	};

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			{step === 0 && (
				<BoxDropzone
					onClose={onClose}
					nextStep={handleFileChange}
				/>
			)}
			{step === 1 && (
				<ConfirmationModal
					handleNextStep={handleLetterUpload}
					handlePrevStep={handlePrevStep}
					isPending={isPending}
					message='¿Estás seguro de cargar el archivo seleccionado?'
				/>
			)}
			{step === 2 && (
				<LastMessage
					closeModal={onClose}
					message='El archivo ha sido cargado con éxito en el usuario seleccionado.'
				/>
			)}
		</CustomModal>
	);
};
