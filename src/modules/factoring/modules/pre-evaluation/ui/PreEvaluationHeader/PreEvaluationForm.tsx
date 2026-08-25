import { SearchIcon } from '@global/icons';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import React from 'react';
import { usePreEvaluationForm } from './usePreEvaluationForm';

export const PreEvaluationForm = () => {
	const { control, handleSubmit } = usePreEvaluationForm();

	return (
		<form
			className='w-full flex items-center flex-col gap-4'
			onSubmit={handleSubmit}>
			<div className='w-full grid grid-cols-1 md:grid-cols-3 gap-4'>
				<CustomInput
					name='ruc'
					control={control}
					label='RUC'
					hasValidation
					width='100%'
					placeholder='Digite su RUC'
				/>

				<CustomInput
					name='socialReason'
					control={control}
					label='Razon Social'
					hasValidation
					width='100%'
					placeholder='Digite su razon social'
				/>

				<CustomDatePicker
					name='dateRequest'
					control={control}
					label='Fecha de solicitud'
					hasValidation
					width='100%'
				/>

				<CustomInput
					name='requestedLine'
					control={control}
					label='Linea Solicitada'
					hasValidation
					placeholder='Digite el monto'
					width='100%'
				/>

				<CustomInput
					name='exchangeRate'
					control={control}
					label='Tipo de cambio'
					hasValidation
					placeholder='Digite el tipo de cambio'
					width='100%'
				/>

				<CustomSelectForms
					control={control}
					name='company'
					label='Empresa'
					options={[]}
					width='100%'
				/>
			</div>

			<button
				type='submit'
				className='w-full sm:w-[200px] btn-blue h-14 
				disabled:bg-[#D2E3F6]'>
				<SearchIcon /> Pre evaluar
			</button>
		</form>
	);
};
