import { CustomModal } from '@ui/CustomModal/CustomModal';
import { UpdateIssuerForm } from './UpdateIssuerForm';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { useSteps } from '@global/hooks/useSteps';
import { useQueryClient } from '@tanstack/react-query';

export const ModalUpdateIssuer = ({ isOpen, onClose }) => {
	const { handleNextStep, step, resetStep } = useSteps();
	const queryClient = useQueryClient();

	const onCloseModal = () => {
		resetStep();
		onClose();

		if (step === 1) {
			queryClient.invalidateQueries({ queryKey: ['get-list-address-ubigeo'] });
		}
	};

	const getSteps = () => {
		if (step === 0) {
			return (
				<UpdateIssuerForm
					nextStep={handleNextStep}
					onClose={onCloseModal}
				/>
			);
		}

		if (step === 1) {
			return (
				<LastMessage
					closeModal={onCloseModal}
					message={`Se han cambiado datos de dirección con éxito`}
				/>
			);
		}
	};

	return (
		<CustomModal
			open={isOpen}
			onClose={onCloseModal}>
			{getSteps()}
		</CustomModal>
	);
};
