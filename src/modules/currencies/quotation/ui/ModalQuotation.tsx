import { WarningIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open?: boolean;
	onClose?: () => void;
	onSubmit?: () => void;
}

export const ModalQuotation = ({ onClose, onSubmit, open }: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex flex-col items-center gap-4 text-blue-400'>
				<WarningIcon
					fill='#F6BC2F'
					className='size-20'
				/>

				<h2 className='text-xl font-medium'>¡Importante!</h2>

				<p className='text-center'>
					¿Está seguro de enviar los cambios? Una vez enviados, pasarán a
					revisión
				</p>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton
						type='submit'
						onClick={onSubmit}>
						Confirmar
					</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
