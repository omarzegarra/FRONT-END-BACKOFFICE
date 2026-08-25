'use client';

import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useOrderFormat } from '../hooks/useOrderFormat';
import { FormTerms } from '@ui/Atoms/FormTerms';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';

export const OrderFormat = () => {
	const {
		control,
		isValid,
		handleSubmit,
		formatTypeList,
		operationTypeList,
		clientsList,
		isFetchingClients,
		setSearch,
	} = useOrderFormat();

	return (
		<form
			onSubmit={handleSubmit}
			className='bg-white rounded-[10px] w-full px-[15px] py-4 lg:px-[26px] space-y-5'>
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
				<CustomSelectForms
					control={control}
					name='format'
					label='Formato'
					options={formatTypeList}
					width='100%'
					variant='secondary'
				/>
				<CustomSelectForms
					control={control}
					name='operationType'
					label='Tipo de operación'
					options={operationTypeList}
					width='100%'
					variant='secondary'
				/>
				<CustomSearchInput
					control={control}
					name='customer'
					label='Cliente'
					width='100%'
					placeholder='Buscar cliente'
					variant='secondary'
					options={clientsList}
					loading={isFetchingClients}
					onSearch={setSearch}
				/>

				<CustomDatePicker
					control={control}
					name='date'
					label='Fecha'
					width='100%'
					floatingLabelText={false}
				/>

				<div className='flex flex-col justify-center gap-1 sm:col-span-2 lg:col-span-3'>
					<span className='text-blue-400 text-xs font-normal'>
						¿Desea agregar 1 página adicional?
					</span>
					<FormTerms
						control={control}
						label='Sí, quiero agregar un página extra.'
						name='addPage'
						className='text-xs sm:text-sm w-full'
						rounded={false}
					/>
				</div>
				<CustomButton
					type='submit'
					variant='primary'
					sizes='sm'
					className='h-[50px] !text-base sm:col-span-2 md:col-span-3 lg:col-span-1'
					disabled={!isValid}>
					Descargar formato
				</CustomButton>
			</div>
		</form>
	);
};
