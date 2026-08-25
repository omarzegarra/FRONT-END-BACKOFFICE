import { ForbiddenIcon } from '@global/icons';
import React from 'react';

interface Props {
	isExistFile?: boolean;
	nextStep?: () => void;
	closeModal?: () => void;
	isPending: boolean;
}

export const ConfirmUpload = ({
	isExistFile,
	closeModal,
	nextStep,
	isPending,
}: Props) => {
	return (
		<div className='p-8 text-[#14205B] flex flex-col items-center justify-center gap-5'>
			<ForbiddenIcon
				className='size-20'
				fill='#FF0000'
			/>

			<h2 className='text-2xl font-medium'>¡Importante!</h2>
			<p className='text-lg text-center flex flex-col gap-1'>
				¿Estás seguro de cargar el archivo seleccionado?
				<span>{isExistFile && 'Este reemplazará el actual'}</span>
			</p>
			<div className='w-full grid grid-cols-1 gap-4 md:grid-cols-2 mt-5'>
				<button
					disabled={isPending}
					className='bg-[#E6E6E6] h-12 text-[#667085] font-medium rounded-lg'
					onClick={closeModal}>
					No, regresar
				</button>
				<button
					className='bg-[#44B200] h-12 text-white font-medium rounded-lg'
					onClick={nextStep}
					disabled={isPending}>
					Si, continuar
				</button>
			</div>
		</div>
	);
};
