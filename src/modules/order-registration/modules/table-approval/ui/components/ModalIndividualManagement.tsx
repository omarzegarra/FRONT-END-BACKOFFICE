import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalIndividualManagement } from '../../hooks/useModalIndividualManagement';
import { WarningIcon } from '@global/icons';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { TYPE_APPROVAL } from '../../enum';

interface IModalIndividualManagementProps {
	open: boolean;
	onClose: () => void;
	type?: TYPE_APPROVAL;
}

export const ModalIndividualManagement = ({
	open,
	onClose,
	type = TYPE_APPROVAL.TABLE,
}: IModalIndividualManagementProps) => {
	const { typeModal, onSubmit } = useModalIndividualManagement(type);

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex flex-col items-center gap-4 text-blue-400 mt-8'>
				<WarningIcon className='text-6xl' />
				<h3 className='font-bold text-xl text-center'>¡Importante!</h3>
				<p className='text-center text-base'>
					¿Está seguro que desea{' '}
					{typeModal === 'approve' ? 'aprobar' : 'rechazar'} esta solicitud?
				</p>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4'>
					<CustomButton
						type='button'
						variant='outline'
						className='w-full'
						sizes='md'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						variant='primary'
						className='w-full'
						sizes='md'
						onClick={onSubmit}>
						{typeModal === 'approve' ? 'Aprobar' : 'Rechazar'}
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
