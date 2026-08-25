import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onClose: () => void;
	isMasiveUpload?: boolean;
	isUploading?: boolean;
	handleUpload: (file: File[]) => Promise<void>
}

export const ModalEditDocumentReq = ({
	onClose,
	open,
	handleUpload,
	isMasiveUpload,
	isUploading,
}: Props) => {
	return (
		<CustomModal
			onClose={onClose}
			open={open}>
			<BoxDropzone
				typeFile='pdf'
				maxFiles={isMasiveUpload ? null : 1}
				nextStep={handleUpload}
				onClose={onClose}
				isPending={isUploading}
			/>
		</CustomModal>
	);
};
