import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { Control, FieldErrors } from 'react-hook-form';
import { LINKAGE_TYPES, CONFIRMATION_CHOICES } from '../../../../consts/mocks';
import { ProxiesPatrimoniesArrayDataSchemaSchema } from './schema/proxy.schema';
import { CustomPhoneInput } from '@ui/Atoms/CustomPhoneInput';
import { ISelectOptionGlobal } from '@global/interface/select.interface';
import { useLocationArrayFields } from 'modules/customer-registration/hooks/customer-registration/useLocationArrayFields';
import { CustomMultipleSelect } from '@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect';

interface Props {
	index: number;
	control: Control<ProxiesPatrimoniesArrayDataSchemaSchema>;
	errors?: FieldErrors<ProxiesPatrimoniesArrayDataSchemaSchema>;
	documentsTypes?: ISelectOptionGlobal[];
	professions?: ISelectOptionGlobal[];
	statusCivil?: ISelectOptionGlobal[];
	genres?: ISelectOptionGlobal[];
}

export const BodyAccordionProxiesPatrimony = ({
	control,
	index,
	errors,
	genres = [],
	professions = [],
	statusCivil = [],
	documentsTypes = [],
}: Props) => {
	const { countriesData } = useLocationArrayFields({
		fieldPrefix: `proxies.${index}`,
	});

	return (
		<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
			<CustomSelectForms
				name={`proxies.${index}.documentType`}
				label='Tipo de Documento'
				options={documentsTypes}
				control={control}
				variant='secondary'
				width='100%'
			/>
			<CustomInput
				name={`proxies.${index}.documentNumber`}
				label='Nro. de Documento'
				control={control}
				variant='secondary'
				hasValidation
				width='100%'
				placeholder='Digite el Nro. de Documento'
				errorMessage={errors?.proxies?.[index]?.documentNumber?.message}
			/>

			<CustomInput
				name={`proxies.${index}.paternalSurname`}
				label='Apellido Paterno'
				control={control}
				variant='secondary'
				isUpperCase
				width='100%'
				hasValidation
				placeholder='Digite el Apellido paterno'
				errorMessage={errors?.proxies?.[index]?.paternalSurname?.message}
			/>
			<CustomInput
				name={`proxies.${index}.maternalSurname`}
				label='Apellido Materno'
				control={control}
				isUpperCase
				variant='secondary'
				width='100%'
				hasValidation
				placeholder='Digite el Apellido materno'
				errorMessage={errors?.proxies?.[index]?.maternalSurname?.message}
			/>
			<CustomInput
				name={`proxies.${index}.firstName`}
				label='Nombres'
				hasValidation
				isUpperCase
				control={control}
				variant='secondary'
				width='100%'
				placeholder='Digite los Nombres'
				errorMessage={errors?.proxies?.[index]?.firstName?.message}
			/>
			
			<CustomMultipleSelect
				placeholder='-- Seleccioner --'
				isMultiSelect={false}
				height='h-[50px]'
				items={countriesData}
				name={`proxies.${index}.nationality`}
				label='Nacionalidad'
				control={control}
			/>

			<CustomMultipleSelect
				placeholder='-- Seleccioner --'
				isMultiSelect={false}
				height='h-[50px]'
				items={countriesData}
				name={`proxies.${index}.secondNationality`}
				label='Segunda nacionalidad (si aplica)'
				control={control}
			/>

			<CustomInput
				name={`proxies.${index}.passport`}
				label='Pasaporte'
				hasValidation
				isUpperCase
				control={control}
				variant='secondary'
				width='100%'
				placeholder='Digite el Pasaporte'
				errorMessage={errors?.proxies?.[index]?.passport?.message}
			/>

			<CustomDatePicker
				name={`proxies.${index}.birthDate`}
				label='Fecha de Nacimiento'
				control={control}
				width='100%'
				floatingLabelText={false}
				hasValidation
			/>

			<CustomMultipleSelect
				placeholder='-- Seleccioner --'
				isMultiSelect={false}
				height='h-[50px]'
				items={countriesData}
				name={`proxies.${index}.birthPlace`}
				label='Lugar de nacimiento'
				control={control}
			/>

			<CustomSelectForms
				name={`proxies.${index}.gender`}
				label='Sexo'
				options={genres}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomMultipleSelect
				placeholder='-- Seleccioner --'
				isMultiSelect={false}
				height='h-[50px]'
				items={countriesData}
				name={`proxies.${index}.residenceCountry`}
				label='País de residencia'
				control={control}
			/>

			<CustomInput
				name={`proxies.${index}.addressDomicile`}
				label='Dirección de Domicilio'
				control={control}
				hasValidation
				variant='secondary'
				width='100%'
				placeholder='Digite la Direccion de domicilio'
				errorMessage={errors?.proxies?.[index]?.addressDomicile?.message}
			/>

			<CustomPhoneInput
				name={`proxies.${index}.phone`}
				label='Nro. de celular'
				hasValidation
				control={control}
				errorMessage={errors?.proxies?.[index]?.phone?.message}
			/>

			<CustomInput
				name={`proxies.${index}.fax`}
				label='Fax'
				hasValidation
				isUpperCase
				control={control}
				variant='secondary'
				width='100%'
				placeholder='Digite el Fax'
				errorMessage={errors?.proxies?.[index]?.fax?.message}
			/>

			<CustomInput
				name={`proxies.${index}.email`}
				label='Email'
				hasValidation
				control={control}
				variant='secondary'
				width='100%'
				placeholder='Digite el Email'
				errorMessage={errors?.proxies?.[index]?.email?.message}
			/>

			<CustomSelectForms
				name={`proxies.${index}.stateCivil`}
				label='Estado Civil'
				control={control}
				options={statusCivil}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`proxies.${index}.profession`}
				label='Profesión u ocupación'
				control={control}
				options={professions}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`proxies.${index}.isPep`}
				label='¿Es Ud. PEP?'
				options={CONFIRMATION_CHOICES}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`proxies.${index}.linkageCorilSab`}
				label='Indique su vinculación con grupo Coril SAB'
				options={LINKAGE_TYPES}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`proxies.${index}.linkageCorilSt`}
				label='Indique su vinculación con grupo Coril ST'
				options={LINKAGE_TYPES}
				control={control}
				variant='secondary'
				width='100%'
			/>
		</div>
	);
};
