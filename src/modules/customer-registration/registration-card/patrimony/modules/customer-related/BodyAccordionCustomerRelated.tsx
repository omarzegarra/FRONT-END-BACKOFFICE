import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFormContext } from 'react-hook-form';
import {
	LINKAGE_TYPES,
	PERSON_TYPES,
	RELATIONSHIPS,
} from '../../../../consts/mocks';
import { ISelectOptionGlobal } from '@global/interface/select.interface';
import { useGetDataByDocument } from 'modules/customer-registration/hooks/customer-registration/useGetDataByDocument';
import { useUpdateEffect } from '@global/hooks/useUpdateEffect';
import { useLocationArrayFields } from 'modules/customer-registration/hooks/customer-registration/useLocationArrayFields';
import { FIELD_MAPPING_RELATED_RENIEC } from './const';
import { DocType } from '@global/constants/enums';

interface Props {
	index: number;
	dataDocumentTypes?: ISelectOptionGlobal[];
}

export const BodyAccordionCustomerRelated = ({
	index,
	dataDocumentTypes,
}: Props) => {
	const {
		control,
		formState: { errors },
		watch,
	} = useFormContext();

	const watchDocumentType = watch(`related.${index}.documentType`);
	const watchDocumentNumber = watch(`related.${index}.documentNumber`);
	const watchResidenceCountry = watch(`related.${index}.countryResidence`);

	const { getReniecData, loadingReniec } = useGetDataByDocument();

	const {
		countriesData,
		districtData,
		departmentsData,
		initialCountry,
		initialDepartment,
		initialProvince,
		provincesData,
	} = useLocationArrayFields({
		countryFieldName: `countryResidence`,
		fieldPrefix: `related.${index}`,
	});

	useUpdateEffect(() => {
		getReniecData({
			docNumber: watchDocumentNumber,
			docType: watchDocumentType,
			fieldMapping: FIELD_MAPPING_RELATED_RENIEC,
			index,
			prefix: `related.${index}`,
			refCountry: initialCountry,
			refDepartment: initialDepartment,
			refProvince: initialProvince,
		});
	}, [watchDocumentType, watchDocumentNumber]);

	return (
		<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
			<CustomSelectForms
				name={`related.${index}.typePerson`}
				label='Tipo de Persona'
				options={PERSON_TYPES}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`related.${index}.relationClient`}
				label='Relación con el Cliente'
				options={RELATIONSHIPS}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`related.${index}.documentType`}
				label='Tipo de Documento'
				options={dataDocumentTypes}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomInput
				name={`related.${index}.documentNumber`}
				label='Nro. de Documento'
				control={control}
				variant='secondary'
				isUpperCase
				width='100%'
				hasValidation
				errorMessage={errors?.related?.[index]?.documentNumber?.message}
			/>

			{watchDocumentType === DocType.RUC && (
				<CustomInput
					name={`related.${index}.reasonSocial`}
					label='Razon Social'
					control={control}
					variant='secondary'
					hasValidation
					width='100%'
					errorMessage={errors?.related?.[index]?.reasonSocial?.message}
				/>
			)}

			<CustomSelectForms
				name={`related.${index}.countryResidence`}
				label='País de Residencia'
				options={countriesData}
				control={control}
				variant='secondary'
				isLoading={loadingReniec[index]}
				width='100%'
			/>

			{watchResidenceCountry === 'PE' && (
				<>
					<CustomSelectForms
						name={`related.${index}.department`}
						label='Departamento'
						options={departmentsData}
						control={control}
						variant='secondary'
						isLoading={loadingReniec[index]}
						width='100%'
					/>

					<CustomSelectForms
						name={`related.${index}.province`}
						label='Provincia'
						options={provincesData}
						control={control}
						variant='secondary'
						isLoading={loadingReniec[index]}
						width='100%'
					/>

					<CustomSelectForms
						name={`related.${index}.district`}
						label='Distrito'
						options={districtData}
						control={control}
						variant='secondary'
						isLoading={loadingReniec[index]}
						width='100%'
					/>
				</>
			)}

			<CustomInput
				name={`related.${index}.addressDomicile`}
				label='Dirección de domicilio'
				control={control}
				variant='secondary'
				isUpperCase
				width='100%'
				hasValidation
				isLoading={loadingReniec[index]}
				errorMessage={errors?.related?.[index]?.addressDomicile?.message}
			/>

			<CustomSelectForms
				name={`related.${index}.constitutionPlace`}
				label='Lugar de constitucion'
				options={countriesData}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomInput
				name={`related.${index}.porcentageParticipation`}
				label='% de participación'
				control={control}
				variant='secondary'
				width='100%'
				errorMessage={
					errors?.related?.[index]?.porcentageParticipation?.message
				}
			/>
			<CustomSelectForms
				name={`related.${index}.linkageCorilSab`}
				label='Indique su vinculación con grupo Coril SAB'
				options={LINKAGE_TYPES}
				control={control}
				variant='secondary'
				width='100%'
			/>

			<CustomSelectForms
				name={`related.${index}.linkageCorilSt`}
				label='Indique su vinculación con grupo Coril ST'
				options={LINKAGE_TYPES}
				control={control}
				variant='secondary'
				width='100%'
			/>
		</div>
	);
};
