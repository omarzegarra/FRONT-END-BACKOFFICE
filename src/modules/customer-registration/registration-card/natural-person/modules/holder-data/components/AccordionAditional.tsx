import { ArrowDownIcon, TrashIcon } from '@global/icons';
import {
	Accordion,
	AccordionDetails,
	AccordionSummary,
	Typography,
} from '@mui/material';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { useEffect, useRef } from 'react';
import { Control, FieldErrors, WatchInternal } from 'react-hook-form';
import { FormAdditionalDataSchema } from '../schema/form-aditonal-data.schema';
import { ISelectOptionGlobal } from '@global/interface/select.interface';
import { useBasicData } from '../../../hooks/useBasicData';
import { useStoresNaturalSteps } from 'modules/customer-registration/hooks/useStoresNaturalSteps';
import { beneficiaryDataSchema } from '../schema/beneficiary-data.schema';

interface Props {
	index: number;
	remove: (index: number) => void;
	control: Control<FormAdditionalDataSchema>;
	errors?: FieldErrors<FormAdditionalDataSchema>;
	watch: WatchInternal<FormAdditionalDataSchema>;
	getDataReniec?: (docType: string, docNumber: string, index: number) => void;
	loadingReniec?: Record<number, boolean>;
	documentTypeData?: ISelectOptionGlobal[];
}

export const AccordionAditional = ({
	control,
	index,
	remove,
	watch,
	errors,
	documentTypeData,
	getDataReniec,
	loadingReniec,
}: Props) => {
	const watchDocType = watch(`arrayBeneficiary.${index}.docType`);
	const watchDocNumber = watch(`arrayBeneficiary.${index}.docNumber`);

	const {currentPooledCustomer} = useStoresNaturalSteps();

	const previousDocRef = useRef<Record<number, string>>({});
	const isFirstRender = useRef(true);

	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false;
			return;
		}
		const docNumber = currentPooledCustomer?.documentNumber || "";
		const docType = currentPooledCustomer?.documentType || "";

		const key = `${watchDocType}-${watchDocNumber}`;

		if (previousDocRef.current[index] === key) return;

		getDataReniec(watchDocType, watchDocNumber, index);
		previousDocRef.current[index] = key;
	}, [watchDocType, watchDocNumber]);

	return (
		<Accordion className='mt-5'>
			<AccordionSummary
				expandIcon={
					<ArrowDownIcon
						className='text-blue-400'
						sx={{ fontSize: '34px' }}
					/>
				}
				sx={{
					flexDirection: 'row-reverse',
				}}
				className='bg-[#E7F0FF]'>
				<div className='flex justify-between w-full items-center ml-2'>
					<Typography
						component='span'
						className='text-blue-400 text-sm lg:text-lg'>
						Beneficiario {index + 1}
					</Typography>
					{index > 0 && (
						<div onClick={() => remove(index)}>
							<TrashIcon />
						</div>
					)}
				</div>
			</AccordionSummary>
			<AccordionDetails>
				<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 mt-5'>
					<CustomSelectForms
						control={control}
						name={`arrayBeneficiary.${index}.docType`}
						label='Tipo de Documento'
						options={documentTypeData}
						variant='secondary'
						width='100%'
					/>
					<CustomInput
						control={control}
						name={`arrayBeneficiary.${index}.docNumber`}
						label='Número de Documento'
						variant='secondary'
						width='100%'
						errorMessage={errors?.arrayBeneficiary?.[index]?.docNumber?.message || errors?.arrayBeneficiary?.message}
						hasValidation
						placeholder='Digite el numero de documento'
						disabled={!watchDocType}
						documentParent={watchDocType}
					/>
					<CustomInput
						control={control}
						name={`arrayBeneficiary.${index}.paternalSurname`}
						label='Apellido Paterno'
						variant='secondary'
						width='100%'
						isLoading={loadingReniec[index]}
						errorMessage={
							errors?.arrayBeneficiary?.[index]?.paternalSurname?.message
						}
						hasValidation
						placeholder='Digite el apellido paterno'
						isUpperCase
					/>
					<CustomInput
						control={control}
						name={`arrayBeneficiary.${index}.maternalSurname`}
						label='Apellido Materno'
						variant='secondary'
						isLoading={loadingReniec[index]}
						width='100%'
						errorMessage={
							errors?.arrayBeneficiary?.[index]?.maternalSurname?.message
						}
						hasValidation
						placeholder='Digite el apellido materno'
						isUpperCase
					/>
					<CustomInput
						control={control}
						name={`arrayBeneficiary.${index}.firstName`}
						label='Nombres'
						variant='secondary'
						width='100%'
						isLoading={loadingReniec[index]}
						errorMessage={errors?.arrayBeneficiary?.[index]?.firstName?.message}
						hasValidation
						placeholder='Digite los nombres'
						isUpperCase
					/>
				</div>
			</AccordionDetails>
		</Accordion>
	);
};
