'use client';

import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { useAddresData } from './useAddresData';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';

export const AddressDataContainer = () => {
	const {
		control,
		dataCountries,
		dataDepartments,
		dataDistricts,
		dataProvinces,
		handleSubmit,
		isValid,
		errors,
	} = useAddresData();

	return (
		<>
			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
					<CustomMultipleSelect
						name='country'
						label='País de domicilio'
						items={dataCountries}
						control={control}
						isMultiSelect={false}
						height='h-[50px]'
						placeholder='--Seleccione--'
					/>

					<CustomMultipleSelect
						name='department'
						label='Departamento'
						items={dataDepartments}
						control={control}
						isMultiSelect={false}
						height='h-[50px]'
						placeholder='--Seleccione--'
					/>

					<CustomMultipleSelect
						name='province'
						label='Provincia'
						items={dataProvinces}
						control={control}
						isMultiSelect={false}
						height='h-[50px]'
						placeholder='--Seleccione--'
					/>
					<CustomMultipleSelect
						name='district'
						label='Distrito'
						items={dataDistricts}
						control={control}
						isMultiSelect={false}
						height='h-[50px]'
						placeholder='--Seleccione--'
					/>

					<CustomInput
						name='direction'
						label='Dirección'
						control={control}
						variant='secondary'
						width='100%'
						hasValidation
						isUpperCase
						placeholder='Digite la dirección'
						errorMessage={errors.direction?.message}
					/>
				</div>
				<ButtonActions
					disabled={!isValid}
					type='submit'
				/>
			</form>
		</>
	);
};
