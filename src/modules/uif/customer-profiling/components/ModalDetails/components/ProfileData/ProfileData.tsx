import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { ProfileDataTable } from './ProfileDataTable';

interface Props {
	nextStep: () => void;
}

export const ProfileData = ({ nextStep }: Props) => {
	return (
		<div className='flex items-center flex-col gap-4 justify-center gap-x-5 mt-[24px] text-blue-400'>
			<h3 className='text-xl lg:text-2xl font-bold'>Datos del Perfilamiento</h3>

			<ProfileDataTable />

			<div className='grid grid-cols-1 gap-y-2 mt-[25px] w-full'>
				<CustomButton
					type='button'
					onClick={nextStep}>
					Ver Detalle del Perfilamiento
				</CustomButton>
				<CustomButton
					type='button'
					variant='outline'>
					Descargar
				</CustomButton>
			</div>
		</div>
	);
};
