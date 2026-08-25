import { BoxDropzone } from '@ui/BoxDropzone/ui/BoxDropzone';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface ModalRegisterMassiveProps {
	open: boolean;
	onClose: () => void;
	onSubmit?: (files: File[]) => void;
}

export const ModalRegisterMassive = ({
	onClose,
	onSubmit,
	open,
}: ModalRegisterMassiveProps) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className="flex flex-col gap-4 overflow-y-auto px-12 pt-12 pb-12 pr-12 max-h-[calc(100vh-64px)]">
				<BoxDropzone
					onClose={onClose}
					nextStep={onSubmit}
					maxFiles={1}
					typeFile='xlsx'
					isUploadDocument={true}
					urlDocument={"/document/RegistroBien.xlsx"}
				/>
			</div>
		</CustomModal>
	);
};
