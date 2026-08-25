import { useModalEditNumber } from './useModalEditNumber';

import { CustomModal } from '@ui/CustomModal/CustomModal';
import { LastMessage } from '../../../ui/Atoms/LastMessage/LastMessage';
import {
	IValuesCustodyLetter,
	SelectedCodes,
} from '../../interfaces/response/custody-letter.interface';
import { useQueryClient } from '@tanstack/react-query';
import { EditTableInvestment } from 'modules/values/modules/custody/components/EditionNumber/EditTableInvestment/EditTableInvestment';

interface Props {
	open: boolean;
	handleClose: () => void;
	currentValue: IValuesCustodyLetter;
	codes: SelectedCodes;
	username: string;
	isEditable?: boolean;
}

export const ModalEditNumber = ({
	open,
	handleClose,
	codes,
	currentValue,
	username,
	isEditable = true,
}: Props) => {
	const { handleNextStep, resetStep, step } = useModalEditNumber();
	const queryClient = useQueryClient();

	const closeModal = () => {
		handleClose();
		resetStep();

		if (step === 1) {
			queryClient.invalidateQueries({
				queryKey: ['get-custody'],
			});
		}
	};

	return (
		<CustomModal
			open={open}
			onClose={closeModal}>
			{step === 0 && (
				<EditTableInvestment
					codes={codes}
					currentValue={currentValue}
					nextStep={handleNextStep}
					closeModal={closeModal}
					isEditable={isEditable}
				/>
			)}
			{step === 1 && (
				<LastMessage
					message={`Se ha cambiado número de nemotécnico con éxito de cliente: ${username}`}
					closeModal={closeModal}
				/>
			)}
		</CustomModal>
	);
};
