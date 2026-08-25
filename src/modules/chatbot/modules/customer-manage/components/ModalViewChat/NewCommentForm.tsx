import { ArrowRightIcon } from '@mui/x-date-pickers';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import React from 'react';
import { useForm } from 'react-hook-form';

interface Props {
	onClose: () => void;
	onOpenAlert?: () => void;
}

export const NewCommentForm = ({ onClose, onOpenAlert }: Props) => {
	const { control } = useForm();

	return (
		<div className='flex items-center flex-col gap-2 mt-[25px]'>
			<form className='w-full grid grid-cols-7 sm:grid-cols-11 gap-2'>
				<div className='col-span-6 sm:col-span-10 w-full'>
					<CustomInput
						name='comment'
						control={control}
						label='Respuesta de funcionario:'
						width='100%'
						variant='secondary'
						placeholder='Escribe un mensaje...'
					/>
				</div>

				<div className='flex items-end h-full '>
					<button
						type='submit'
						className='p-5 size-[50px] btn-blue'>
						<ArrowRightIcon />
					</button>
				</div>
			</form>

			<CustomButton
				variant='primary'
				type='button'
				className='w-full'
				onClick={onOpenAlert}>
				Cerrar conversación
			</CustomButton>
		</div>
	);
};
