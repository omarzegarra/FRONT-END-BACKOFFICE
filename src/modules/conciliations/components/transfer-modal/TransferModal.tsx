import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { WarningStep } from './WarningStep';
import { useTranferModal } from './useTranferModal';
import { SuccessStep } from './SuccessStep';

interface ITransferModalProps {
	open: boolean;
	onClose: () => void;
}

export const TransferModal = ({ onClose, open }: ITransferModalProps) => {
	const {
		step,
		handleGetFileStep,
		handleTranferAccount,
		handleClose,
		transferData,
		selectRow,
		isPending,
	} = useTranferModal(onClose);

	const getStep = () => {
		if (step === 0)
			return (
				<BoxDropzone
					typeFile='xlsx'
					onClose={handleClose}
					hasSkipButton={true}
					elements={selectRow}
					selectedElements={selectRow.length}
					nextStep={handleGetFileStep}
				/>
			);

		if (step === 1)
			return (
				<WarningStep
					isPending={isPending}
					accounts={selectRow}
					onTranfer={handleTranferAccount}
				/>
			);

		if (step === 2)
			return (
				<SuccessStep
					data={transferData}
					onClose={handleClose}
				/>
			);
	};

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			{getStep()}
		</CustomModal>
	);
};
