import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { ProfileCustomerTable } from './ProfileCustomerTable';

interface Props {
	open: boolean;
	onClose: () => void;
}

export const ModalProfileCustomer = ({ onClose, open }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400'>
				<h3 className='text-xl lg:text-2xl font-bold'>Perfil del Cliente</h3>

				<ProfileCustomerTable />

				<div className='grid grid-cols-1 gap-y-2 w-full'>
					<CustomButton type='button'>Ver PDF</CustomButton>
					<CustomButton
						type='button'
						variant='outline'>
						Descargar PDF
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
