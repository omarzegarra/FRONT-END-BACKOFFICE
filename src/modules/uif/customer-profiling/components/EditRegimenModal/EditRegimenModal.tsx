import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useSteps } from '@global/hooks/useSteps';
import { FirstStepEdit } from './components/FirstStepEdit';
import { SecondStepEdit } from './components/SecondStepEdit';

interface Props {
	open: boolean;
	onClose: () => void;
}
export const EditRegimenModal = ({ onClose, open }: Props) => {
	const { handleNextStep, resetStep, step } = useSteps();

	const handleClose = () => {
		onClose();
		resetStep();
	};

	const getStep = () => {
		switch (step) {
			case 0:
				return (
					<FirstStepEdit
						nextStep={handleNextStep}
						onClose={handleClose}
					/>
				);
			case 1:
				return (
					<SecondStepEdit
						nextStep={handleNextStep}
						onClose={handleClose}
					/>
				);
			default:
				return null;
		}
	};

	return (
		<CustomModal
			open={open}
			onClose={handleClose}>
			{getStep()}
		</CustomModal>
	);
};
