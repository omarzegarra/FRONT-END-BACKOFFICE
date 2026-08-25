import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onClose: () => void;
}

export const PreEvaluationModalFile = ({ onClose, open }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<BoxDropzone />
		</CustomModal>
	);
};
