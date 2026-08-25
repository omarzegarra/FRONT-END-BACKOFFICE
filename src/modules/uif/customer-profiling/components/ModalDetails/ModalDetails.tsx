import { CustomModal } from '@ui/CustomModal/CustomModal';
import { DetailsData } from './components/DetailsData/DetailsData';
import { useSteps } from '@global/hooks/useSteps';
import { ProfileData } from './components/ProfileData/ProfileData';

interface Props {
	onClose: () => void;
	open: boolean;
}

export const ModalDetails = ({ onClose, open }: Props) => {
	const { handleNextStep, resetStep, step } = useSteps();

	const handleClose = () => {
		onClose();
		resetStep();
	};

	const getSteps = () => {
		if (step === 0) {
			return <ProfileData nextStep={handleNextStep} />;
		}

		if (step === 1) {
			return <DetailsData />;
		}
	};

	return (
		<CustomModal
			open={open}
			onClose={handleClose}
			className={`${step === 1 && 'max-w-4xl'}`}>
			{getSteps()}
		</CustomModal>
	);
};
