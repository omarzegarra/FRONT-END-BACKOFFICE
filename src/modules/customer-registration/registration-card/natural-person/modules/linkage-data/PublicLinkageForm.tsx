import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CONFIRMATION_CHOICES, OPTIONS } from 'modules/customer-registration/consts/mocks';
import React from 'react';
import { Control, FieldErrors } from 'react-hook-form';
import { LinkageDataSchema } from './schema/linkage-data.schema';
import { ISelectOptionGlobal } from '@global/interface/select.interface';

interface Props {
	control: Control<LinkageDataSchema>;
	corilGroupRelationship: ISelectOptionGlobal[];
	errors: FieldErrors<LinkageDataSchema>;
	hasPublicFunctions: string;
}

export const PublicLinkageForm = ({
	control,
	corilGroupRelationship,
	errors,
	hasPublicFunctions,
}: Props) => {
	return (
		<div className='grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3 w-full '>
			<CustomSelectForms
				name='hasPublicFunctions'
				label='¿Desempeñó en los 5 ultimos años funciones públicas?'
				control={control}
				options={CONFIRMATION_CHOICES}
				variant='secondary'
				width='100%'
			/>

			{hasPublicFunctions === '1' && (
				<>
					<CustomInput
						name='publicEntity'
						label='Entidad Pública'
						control={control}
						isUpperCase
						variant='secondary'
						hasValidation
						width='100%'
						errorMessage={errors?.publicEntity?.message}
					/>

					<CustomInput
						name='publicEntityPosition'
						label='Cargo en la Entidad Pública'
						control={control}
						isUpperCase
						variant='secondary'
						hasValidation
						errorMessage={errors?.publicEntityPosition?.message}
						width='100%'
					/>
				</>
			)}

			<CustomSelectForms
				name='isInstitutionalInvestor'
				label='¿Es Ud Inversionista institucional?'
				control={control}
				options={CONFIRMATION_CHOICES}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name='isPEP'
				options={CONFIRMATION_CHOICES}
				label='¿ES PEP?'
				control={control}
				variant='secondary'
				width='100%'
			/>

			{/*
				<CustomInput
						name='publicFunctionLast5Years'
						hasValidation
						label='Funcion pública en los últimos 5 años'
						control={control}
						variant='secondary'
						isUpperCase
						errorMessage={errors?.publicFunctionLast5Years?.message}
						width='100%'
					/>
				
			*/}

			{/* <CustomSelectForms
				name='corilGroupRelationship'
				options={corilGroupRelationship}
				label='Indique la vinculación con Grupo coril SAB/SAF'
				control={control}
				variant='secondary'
				width='100%'
			/> */}
		</div>
	);
};
