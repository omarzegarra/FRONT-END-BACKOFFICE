import { NotificationIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

interface Props {
	open: boolean;
	onClose: () => void;
	onConfirm: () => void;
}

export const ModalConfirmationScheduling = ({
	onClose,
	open,
	onConfirm,
}: Props) => {
	return (
		<CustomModal
			open={open}
			onClose={onClose}>
			<div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400 px-4 w-full'>
				<div className='flex flex-col items-center text-center gap-4'>
					<NotificationIcon className='size-20 text-blue-200' />

					<h3 className='text-2xl sm:text-3xl font-bold'>
						Confirmación de programación
					</h3>

					<p className='text-sm sm:text-base'>
						Estás por programar la campaña “Promoción Verano 2025” para el día
						26/06/2025 a las 10:00 AM. Se enviará a 35 destinatarios
						seleccionados.
					</p>

					<p className='text-sm sm:text-base'>
						¿Deseas confirmar esta programación?
					</p>
				</div>

				<div className='grid grid-cols-1 gap-y-2 lg:gap-x-6 lg:grid-cols-2 w-full'>
					<CustomButton
						variant='outline'
						onClick={onClose}>
						Cancelar
					</CustomButton>
					<CustomButton onClick={onConfirm}>Confirmar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
