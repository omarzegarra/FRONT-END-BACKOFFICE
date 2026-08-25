'use client';

import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useModalFilter } from '../../hooks/useModalFilter';

interface Props {
	open: boolean;
	handleClose: () => void;
}

export const ModalFilter = ({ handleClose, open }: Props) => {
	const { control, handleSubmit, onSubmit, handleReset } = useModalFilter({
		handleClose,
	});

	return (
		<CustomModal
			open={open}
			onClose={handleClose}>
			<h3 className='font-bold text-[24px] text-blue-400 lg:text-[32px]'>
				Filtro Avanzado
			</h3>
			<p className='font-medium text-sm text-blue-400 my-[30px] lg:text-base'>
				Seleccione los campos para filtrar de manera específica
			</p>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div className='grid grid-cols-1 gap-x-[45px] gap-y-[10px] lg:gap-y-[30px] lg:grid-cols-2'>
					<CustomInput
						width='100%'
						height='50px'
						label='Serie Y Numeración de Factura'
						name='invoiceSeries'
						control={control}
						placeholder='Digite el número'
					/>
					<CustomDatePicker
						width='100%'
						height='50px'
						label='Fecha de Vencimiento'
						name='expirationDate'
						control={control}
					/>
				</div>
				<div className='mt-[30px] grid grid-cols-1 gap-x-[45px] gap-y-[10px] lg:gap-y-[30px] lg:grid-cols-2'>
					<button
						className='!text-[20px] h-[40px] lg:h-[58px] btn-white-blue'
						type='button'
						onClick={handleReset}>
						Borrar Filtros
					</button>
					<button
						className='!text-[20px] h-[40px] lg:h-[58px] btn-blue'
						type='submit'>
						Filtrar
					</button>
				</div>
			</form>
		</CustomModal>
	);
};
