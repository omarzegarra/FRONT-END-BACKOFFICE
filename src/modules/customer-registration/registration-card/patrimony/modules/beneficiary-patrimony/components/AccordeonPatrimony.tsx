import { ArrowDownIcon, TrashIcon } from '@global/icons';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Typography,
} from '@mui/material';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useFormContext } from 'react-hook-form';
import { useEffect } from 'react';
import { ISelectOptionGlobal } from '@global/interface/select.interface';
import { useGetDataByDocument } from 'modules/customer-registration/hooks/customer-registration/useGetDataByDocument';
import { FIELDS_MAPPING_RENIEC } from '../const/fields.const';

interface Props {
	index?: number;
	remove?: (index: number, docNum: string, docType: string) => void;
	documentTypeData?: ISelectOptionGlobal[];
	beneficiaryTypeData?: ISelectOptionGlobal[];
	openIndex?: number;
	handleChangeOpenIndex: (index: number) => void;
	isCompleted?: boolean;
}

export const AccordeonPatrimony = ({
	index,
	remove,
	documentTypeData,
	openIndex,
	handleChangeOpenIndex,
	beneficiaryTypeData = [],
	isCompleted,
}: Props) => {
	const {
		control,
		formState: { errors },
		watch,
	} = useFormContext();

	const watchDocType = watch(`beneficiaries.${index}.documentType`);
	const watchDocNumber = watch(`beneficiaries.${index}.documentNumber`);

	const { getReniecData, loadingReniec } = useGetDataByDocument();

	useEffect(() => {
		if (isCompleted) return;
		getReniecData({
			docNumber: watchDocNumber,
			docType: watchDocType,
			fieldMapping: FIELDS_MAPPING_RENIEC,
			index,
			prefix: `beneficiaries.${index}`,
		});
	}, [watchDocType, watchDocNumber]);

	return (
		<Accordion
			expanded={openIndex === index}
			onChange={() => handleChangeOpenIndex(index)}
			className='shadow-none w-full'>
			<AccordionSummary
				expandIcon={<ArrowDownIcon />}
				sx={{ flexDirection: 'row-reverse' }}
				className='bg-[#E7F0FF]'>
				<div className='flex items-center justify-between w-full ml-2'>
					<Typography>Beneficiario {index + 1}</Typography>
					{index !== 0 && (
						<div onClick={() => remove(index, watchDocNumber, watchDocType)}>
							<TrashIcon />
						</div>
					)}
				</div>
			</AccordionSummary>
			<AccordionDetails>
				<div className='w-full flex flex-col gap-8'>
					<div className='grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full'>
						<CustomSelectForms
							name={`beneficiaries.${index}.beneficiaryType`}
							label='Tipo de Beneficiario'
							options={beneficiaryTypeData}
							control={control}
							variant='secondary'
							width='100%'
						/>

						<CustomSelectForms
							name={`beneficiaries.${index}.documentType`}
							label='Tipo de Documento'
							options={documentTypeData}
							control={control}
							variant='secondary'
							width='100%'
						/>
						<CustomInput
							name={`beneficiaries.${index}.documentNumber`}
							label='Nro. de Documento'
							placeholder='Digite el Nro. de Documento'
							control={control}
							variant='secondary'
							hasValidation
							errorMessage={
								errors?.beneficiaries?.[index]?.documentNumber?.message
							}
							width='100%'
						/>
						<CustomInput
							name={`beneficiaries.${index}.paternalSurname`}
							label='Apellido Paterno'
							placeholder='Digite el Apellido paterno'
							control={control}
							variant='secondary'
							isUpperCase
							width='100%'
							hasValidation
							isLoading={loadingReniec[index]}
							errorMessage={
								errors?.beneficiaries?.[index]?.paternalSurname?.message
							}
						/>
						<CustomInput
							name={`beneficiaries.${index}.maternalSurname`}
							label='Apellido Materno'
							placeholder='Digite el Apellido materno'
							control={control}
							isUpperCase
							variant='secondary'
							width='100%'
							hasValidation
							isLoading={loadingReniec[index]}
							errorMessage={
								errors?.beneficiaries?.[index]?.maternalSurname?.message
							}
						/>
						<CustomInput
							name={`beneficiaries.${index}.firstName`}
							label='Nombres'
							placeholder='Digite los Nombres'
							hasValidation
							isUpperCase
							isLoading={loadingReniec[index]}
							errorMessage={errors?.beneficiaries?.[index]?.firstName?.message}
							control={control}
							variant='secondary'
							width='100%'
						/>
					</div>
				</div>
			</AccordionDetails>
		</Accordion>
	);
};
