import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { LastMessage } from '@ui/Atoms/LastMessage/LastMessage';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useFileUploadModal } from './useFileUploadModal';
import { ConfirmUpload } from './ConfirmUpload';
import { useQueryClient } from '@tanstack/react-query';

interface Props {
	open: boolean;
	onClose: () => void;
	isExistFile?: boolean;
	uploadFile: () => void;
	isPending: boolean;
}

export const FileUploadModal = ({
	onClose,
	open,
	isExistFile,
	uploadFile,
	isPending,
}: Props) => {
	const { restStep, step, nextStep } = useFileUploadModal();
	const queryClient = useQueryClient();

	const handleCloseModal = () => {
		if (step === 2) {
			queryClient.invalidateQueries({ queryKey: ['edit-instruction'] });
		}

		restStep();
		onClose();
	};

	const handleUploadFile = () => {
		uploadFile();
		nextStep();
	};

	const getStep = () => {
		if (step === 0)
			return (
				<BoxDropzone
					maxFiles={1}
					nextStep={nextStep}
					onClose={handleCloseModal}
					typeFile='pdf'
					isPending={isPending}
				/>
			);

		if (step === 1)
			return (
				<ConfirmUpload
					isPending={isPending}
					isExistFile={isExistFile}
					nextStep={handleUploadFile}
					closeModal={handleCloseModal}
				/>
			);

		if (step === 2)
			return (
				<LastMessage
					closeModal={handleCloseModal}
					message={'El archivo se ha subido correctamente'}
				/>
			);
	};

	return (
		<CustomModal
			open={open}
			onClose={handleCloseModal}>
			{getStep()}
		</CustomModal>
	);
};
