import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import React from 'react';

interface Props {
	handleNextStep: () => void;
	onOpenAlert?: () => void;
}

export const ViewChatActions = ({ handleNextStep, onOpenAlert }: Props) => {
	return (
		<div className='grid grid-cols-1 gap-y-2 mt-[25px] lg:gap-x-6 lg:grid-cols-2'>
			<CustomButton
				variant='outline'
				type='button'
				onClick={onOpenAlert}>
				Cerrar conversación
			</CustomButton>
			<CustomButton
				type='button'
				onClick={handleNextStep}>
				Continuar conversación
			</CustomButton>
		</div>
	);
};
