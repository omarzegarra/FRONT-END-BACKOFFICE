import React from 'react';
import { MessageEditIcon } from '@global/icons';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomTextarea } from '@ui/Atoms/CustomTextarea/CustomTextarea';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { useFirstStep } from '../hooks/useFirstStep';

interface Props {
	nextStep: () => void;
	onClose?: () => void;
}

export const FirstStepEdit = ({ nextStep }: Props) => {
	const { control, handleSubmit } = useFirstStep({
		nextStep,
	});

	return (
		<>
			<div className='flex items-center justify-center gap-x-5 mb-[21px] mt-[24px]'>
				<MessageEditIcon sx={{ color: '#292D32', fontSize: '24px' }} />
				<h3 className='modal-title'>
					Régimen
				</h3>
			</div>

			<form
				className='space-y-4'
				onSubmit={handleSubmit}>
				<div className='bg-[#E4EDFF] p-4 text-center text-[#14205B] font-medium'>
					<h4>Seleccione la opción correcta</h4>
				</div>

				<div className='text-[#14205B] space-y-4'>
					<div>
						<CustomCheckbox /> Régimen General
					</div>

					<div>
						<CustomCheckbox /> Régimen Reforzado
					</div>
				</div>

				<CustomTextarea
					control={control}
					name='description'
					height='70px'
					placeholder='Descripción'
				/>

				<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2'>
					<CustomButton variant='outline'>Cancelar</CustomButton>
					<CustomButton type='submit'>Guardar</CustomButton>
				</div>
			</form>
		</>
	);
};
