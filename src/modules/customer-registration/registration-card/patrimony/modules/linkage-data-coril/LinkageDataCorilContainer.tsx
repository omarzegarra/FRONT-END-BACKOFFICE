'use client';

import { Typography } from '@mui/material';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';
import { useLinkageDataCoril } from './useLinkageDataCoril';

export const LinkageDataCorilContainer = () => {
	const { control, errors, handleSubmit, isValid } = useLinkageDataCoril();

	return (
		<form
			className='w-full flex flex-1 gap-8 items-center justify-between flex-col'
			onSubmit={handleSubmit}>
			<div className='space-y-8 w-full flex flex-col items-center'>
				<div className='sm:max-w-[350px] w-full'>
					<CustomSelectForms
						name='corilGroupLinkage'
						label='Indique la vinculacion con el grupo Coril'
						options={[]}
						control={control}
						variant='secondary'
						width='100%'
					/>
				</div>

				<div className='w-full space-y-6'>
					<h2 className='text-2xl text-center font-medium'>
						Nivel de conocimiento y experiencia en mercado de valores
					</h2>

					<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
						<CustomSelectForms
							name='hasMadeInvestments'
							label='¿Ha efectuado Ud. algun tipo de inversiones con valores?'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>
						<CustomSelectForms
							name='willMakeInvestments'
							label='¿Ud. Realizará inversiones?'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>
						<CustomSelectForms
							name='seeksFinancingAlternatives'
							label='¿Busca alternativas de financiamiento?'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>

						<CustomInput
							name='sabRepresentative'
							control={control}
							variant='secondary'
							width='100%'
							hasValidation
							label='Representante SAB'
							errorMessage={errors.sabRepresentative?.message}
							placeholder='Digite el representante SAB'
						/>

						<CustomInput
							name='stRepresentative'
							control={control}
							variant='secondary'
							width='100%'
							hasValidation
							label='Representante ST'
							placeholder='Digite el representante ST'
							errorMessage={errors.stRepresentative?.message}
						/>

						<CustomInput
							name='rutCode'
							control={control}
							variant='secondary'
							width='100%'
							hasValidation
							label='Indique código RUT (Opcional)'
							placeholder='Digite el codigo RUT'
							errorMessage={errors.rutCode?.message}
						/>

						<CustomSelectForms
							name='hasWorkedWithOtherSAB'
							label='¿Ha trabajado anteriormente con otra SAB?'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>
						<CustomSelectForms
							name='currentlyWorksWithOtherSAB'
							label='Actualmente trabaja cn otra SAB'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>
						<CustomSelectForms
							name='isRepresentativeOfOtherSAB'
							label='¿Es Ud. Representante de otra SAB?'
							options={[]}
							control={control}
							variant='secondary'
							width='100%'
						/>
					</div>
				</div>
			</div>

			<ButtonActions disabled={!isValid} />
		</form>
	);
};
