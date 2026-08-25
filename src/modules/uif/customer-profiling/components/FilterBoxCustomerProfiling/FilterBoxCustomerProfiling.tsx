import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import React from 'react';
import { useFilterBoxCustomerProfiling } from './useFilterBoxCustomerProfiling';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { SearchIcon } from '@global/icons';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';

export const FilterBoxCustomerProfiling = () => {
	const { control, handleSubmit } = useFilterBoxCustomerProfiling();

	return (
		<form
			className='bg-white w-full px-4 py-6 sm:grid sm:grid-cols-2 sm:gap-4 xl:grid-cols-4 space-y-4 sm:space-y-0 rounded-b-xl'
			onSubmit={handleSubmit}>
			<CustomSelectForms
				control={control}
				name='company'
				label='Empresa:'
				width='100%'
				options={[]}
			/>

			<CustomInput
				control={control}
				name='customerCode'
				label='Código Cliente:'
				width='100%'
				placeholder='Digite el código'
			/>

			<CustomInput
				control={control}
				name='customerName'
				label='Apellidos y Nombres:'
				width='100%'
				placeholder='Digite el cliente'
			/>

			<div className='flex flex-col sm:flex-row items-center gap-4'>
				<button className='flex-1 w-full h-12 btn-blue'>
					<SearchIcon className='mr-1 text-lg' /> Buscar
				</button>

				<CustomButton
					type='button'
					variant='outline'
					sizes='sm'
					className='w-full h-12 flex-1'>
					Limpiar
				</CustomButton>
			</div>
		</form>
	);
};
