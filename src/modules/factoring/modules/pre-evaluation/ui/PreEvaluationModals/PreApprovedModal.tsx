import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomModal } from '@ui/CustomModal/CustomModal';

export const PreApprovedModal = () => {
	return (
		<CustomModal
			open={false}
			onClose={() => {}}>
			<div className='flex flex-col items-center justify-center'>
				<h3 className='text-2xl sm:text-4xl font-bold'>Pre aprobado</h3>

				<p className='text-base sm:text-lg font-medium'>
					Se requiere evaluación de la central de riesgos. ¿Desea solicitar
					evaluación?
				</p>

				<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton type='submit'>Aceptar</CustomButton>
					<CustomButton variant='outline'>Cancelar</CustomButton>
				</div>
			</div>
		</CustomModal>
	);
};
