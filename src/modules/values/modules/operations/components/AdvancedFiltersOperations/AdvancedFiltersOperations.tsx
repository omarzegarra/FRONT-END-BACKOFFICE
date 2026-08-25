import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useAdvancedFiltersOperations } from './useAdvancedFiltersOperations';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';

interface AdvancedFiltersProps {
	open: boolean;
	onClose: () => void;
}

export const AdvancedFiltersOperations = ({
	onClose,
	open,
}: AdvancedFiltersProps) => {
	const {
		control,
		handleSubmit,
		onSubmit,
		handleReset,
		dataInvestment,
		isFetchingInvestment,
		setSearchInvestment,
	} = useAdvancedFiltersOperations(onClose);

	return (
		<CustomModal
			open={open}
			onClose={onClose}>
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
						label='Número de documento'
						name='documentNumber'
						control={control}
						placeholder='Digite el número'
					/>
					<CustomSearchInput
						control={control}
						options={dataInvestment}
						name='investment'
						label='Inversión'
						width='100%'
						onSearch={setSearchInvestment}
						loading={isFetchingInvestment}
						placeholder='Digite el nombre de la inversión'
					/>
					<CustomDatePicker
						control={control}
						name='expirationDate'
						label='Fecha de vencimiento'
						width='100%'
					/>
					<CustomDatePicker
						control={control}
						name='issueDate'
						label='Fecha emisión'
						width='100%'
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
