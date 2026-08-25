import { ConfirmationModal } from '@ui/Atoms/ConfirmationModal/ConfirmationModal';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { TYPE_COMPANY } from 'modules/customer-registration/registration-card/company-type/constants/companies';

interface Props {
	open: boolean;
	onClose: () => void;
	onSubmit: () => void;
	company: string;
}

export const ModalConfirmProfiling = ({
	onClose,
	onSubmit,
	open,
	company,
}: Props) => {
	const findCompany = TYPE_COMPANY.find((item) => item.type === company);

	return (
		<CustomModal
			onClose={onClose}
			open={open}>
			<ConfirmationModal
				handlePrevStep={onClose}
				handleNextStep={onSubmit}
				message={`¿Está seguro que desea perfilar a ${findCompany.name}?`}
			/>
		</CustomModal>
	);
};
