'use client';

import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { COUNTRIES } from 'modules/customer-registration/consts/mocks';
import { HeaderStaticSteps } from 'modules/customer-registration/shared/HeaderStaticSteps';
import { useProxyPower } from './useProxyPower';
import { ButtonActions } from 'modules/customer-registration/shared/ButtonActions';

export const ProxyPowerContainer = () => {
	const { control, errors, handleSubmit, isValid } = useProxyPower();

	return (
		<>
			<HeaderStaticSteps title='Poder del apoderado' />

			<form className='w-full flex flex-1 gap-8 items-center justify-between flex-col' onSubmit={handleSubmit}>
				<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
					<CustomSelectForms
						name='powerData'
						label='Datos del poder'
						options={[
							{
								value: 'individual',
								label: 'Individual',
							},
							{
								value: 'mancomunada',
								label: 'Mancomunada',
							},
						]}
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomDatePicker
						control={control}
						name='dateInscription'
						label='Fecha de inscripcion del poder'
						floatingLabelText={false}
					/>

					<CustomSelectForms
						options={COUNTRIES}
						name='countryInscription'
						label='País de inscripcion del poder'
						control={control}
						variant='secondary'
						width='100%'
					/>

					<CustomInput
						name='numberInscription'
						label='Nro. Partida Registral'
						control={control}
						variant='secondary'
						hasValidation
						width='100%'
						errorMessage={errors.numberInscription?.message}
						placeholder='Digite el Nro. Partida Registral'
					/>
				</div>

				<ButtonActions disabled={!isValid} />
			</form>
		</>
	);
};
