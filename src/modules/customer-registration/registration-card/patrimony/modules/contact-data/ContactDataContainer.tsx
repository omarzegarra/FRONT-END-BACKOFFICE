'use client';

import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { useContactData } from './useContactData';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';

export const ContactDataContainer = () => {
	const {
		control,
		errors,
		handleSubmit,
		isValid,
		documentTypes,
		documentTypeWatch,
		isFetchingDocumentReniec
	} = useContactData();

	return (
		<>
			<HeaderStaticSteps title='Datos del contacto' />

			<form
				className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
				onSubmit={handleSubmit}>
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
					<CustomSelectForms
						name='documentType'
						label='Tipo de Documento'
						options={documentTypes}
						control={control}
						variant='secondary'
						width='100%'
					/>
					<CustomInput
						name='documentNumber'
						label='Nro. de Documento'
						control={control}
						variant='secondary'
						disabled={!documentTypeWatch}
						hasValidation
						width='100%'
						errorMessage={errors.documentNumber?.message}
						placeholder='Digite el Nro. de Documento'
					/>

					<CustomInput
						name='paternalSurname'
						label='Apellido Paterno'
						control={control}
						variant='secondary'
						width='100%'
						isUpperCase
						isLoading={isFetchingDocumentReniec}
						hasValidation
						errorMessage={errors.paternalSurname?.message}
						placeholder='Digite el Apellido paterno'
					/>

					<CustomInput
						name='maternalSurname'
						label='Apellido Materno'
						control={control}
						isLoading={isFetchingDocumentReniec}
						isUpperCase
						variant='secondary'
						width='100%'
						errorMessage={errors.maternalSurname?.message}
						placeholder='Digite el Apellido materno'
					/>

					<CustomInput
						name='firstName'
						label='Nombres'
						hasValidation
						control={control}
						variant='secondary'
						width='100%'
						isLoading={isFetchingDocumentReniec}
						isUpperCase
						errorMessage={errors.firstName?.message}
						placeholder='Digite los nombres'
					/>

					<CustomInput
						name='email'
						label='Email'
						control={control}
						variant='secondary'
						width='100%'
						hasValidation
						errorMessage={errors.email?.message}
						placeholder='Digite el email'
					/>

					<CustomInput
						name='phoneFixed'
						label='Telefono Fijo o celular'
						control={control}
						variant='secondary'
						width='100%'
						hasValidation
						errorMessage={errors.phoneFixed?.message}
						placeholder='Digite el telefono fijo'
					/>

					<CustomInput
						name='charge'
						label='Cargo'
						control={control}
						variant='secondary'
						width='100%'
						hasValidation
						isUpperCase
						errorMessage={errors.charge?.message}
						placeholder='Digite el cargo'
					/>
				</div>
				<ButtonActions disabled={!isValid} />
			</form>
		</>
	);
};
