import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { Control, FieldErrors } from 'react-hook-form';
import { ProxyDataNaturalSchema } from './schema/proxy-data-natura.schema';
import { ISelectOptionGlobal } from '@global/interface/select.interface';

interface Props {
	control: Control<ProxyDataNaturalSchema>;
	errors?: FieldErrors<ProxyDataNaturalSchema>;
	firmType?: ISelectOptionGlobal[];
	countries?: ISelectOptionGlobal[];
}

export const ProxyDataNaturalForm = ({
	control,
	errors,
	countries = [],
	firmType = [],
}: Props) => {
	return (
		<div className='flex items-center flex-col gap-4'>
			<h2 className='text-xl sm:text-2xl font-medium'>Datos del Poder</h2>

			<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
				<CustomSelectForms
					name='firmType'
					options={firmType}
					label='Tipo de Firma (individual / mancomunada)'
					control={control}
					variant='secondary'
					width='100%'
				/>

				<CustomDatePicker
					control={control}
					name='powerDate'
					label='Fecha de inscripción del poder'
					width='100%'
					floatingLabelText={false}
					hasValidation
					errorMessage={errors?.powerDate?.message}
				/>

				<CustomInput
					name='registrationNumber'
					label='Nro. Partida Registral'
					hasValidation
					type='number'
					errorMessage={errors?.registrationNumber?.message}
					control={control}
					variant='secondary'
					width='100%'
					isUpperCase
					placeholder='Digite el Nro de Partida Registral'
				/>

				<CustomMultipleSelect
					control={control}
					name='countryPower'
					label='País de inscripción del poder'
					items={countries}
					isMultiSelect={false}
					placeholder='--Seleccione--'
					height='h-[50px]'
				/>
			</div>
		</div>
	);
};
