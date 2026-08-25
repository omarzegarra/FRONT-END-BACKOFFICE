import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

export const SendSuccessModal = () => {
	return (
		<CustomModal
			open={false}
			onClose={() => {}}>
			<div className='flex flex-col items-center justify-center'>
				<h3 className='text-2xl sm:text-4xl font-bold'>Envío exitoso</h3>

				<p className='text-base sm:text-lg font-medium'>
					Su solicitud fue enviada con éxito
				</p>

				<CustomButton>Cerrar</CustomButton>
			</div>
		</CustomModal>
	);
};
