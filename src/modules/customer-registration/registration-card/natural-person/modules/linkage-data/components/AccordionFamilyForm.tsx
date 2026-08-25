import { ArrowDownIcon } from "@global/icons";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { Accordion, AccordionDetails, AccordionSummary, Typography } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useEffect, useRef } from "react";
import { Control, FieldErrors, useWatch, WatchInternal } from "react-hook-form";
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { useStoresNaturalSteps } from "modules/customer-registration/hooks/useStoresNaturalSteps";

interface AccordionFamilyFormProps {
  index: number;
  control: Control<any>;
  errors: FieldErrors<any>;
  remove: (index: number) => void;
  documentTypeData?: ISelectOptionGlobal[];
  dataTypesRelationships: ISelectOptionGlobal[];
  loadingReniec?: Record<number, boolean>;
	getDataReniec?: (docType: string, docNumber: string, index: number) => void;
}
export const AccordionFamilyForm = ({ index, remove, control, errors, documentTypeData, dataTypesRelationships, loadingReniec, getDataReniec }: AccordionFamilyFormProps) => {
  const watchDocType = useWatch({
    control: control,
    name: `arrayLinkageFamily.${index}.documentType`,
  });
  const watchDocNumber = useWatch({
    control: control,
    name: `arrayLinkageFamily.${index}.documentNumber`
  });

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
    <Accordion className="mt-4">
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
						Vinculación Familiar {index + 1}
					</Typography>
					{index > 0 && (
						<div onClick={() => remove(index)}>
							<TrashIcon width={20} />
						</div>
					)}
				</div>
			</AccordionSummary>
      <AccordionDetails>
        <div className="grid gap-2 md:grid-cols-3 mt-1 gap-6">

          <CustomSelectForms
            name={`arrayLinkageFamily.${index}.documentType`}
            control={control}
            label="Tipo Documento"
            options={documentTypeData || []}
            width="100%"
            variant="secondary"
          />

          <CustomInput
            name={`arrayLinkageFamily.${index}.documentNumber`}
            control={control}
            label="N° Documento"
            errorMessage={errors?.arrayLinkageFamily?.[index]?.documentNumber?.message}
            width="100%"
            variant="secondary"
            hasValidation
          />

          <CustomInput
            name={`arrayLinkageFamily.${index}.firstName`}
            control={control}
            label="Nombres"
            width="100%"
            isUpperCase
            isLoading={loadingReniec[index]}
            variant="secondary"
            hasValidation
          />

          <CustomInput
            name={`arrayLinkageFamily.${index}.paternalLastName`}
            control={control}
            label="Apellido paterno"
            width="100%"
            isUpperCase
            isLoading={loadingReniec[index]}
            variant="secondary"
            hasValidation
          />

          <CustomInput
            name={`arrayLinkageFamily.${index}.maternalLastName`}
            control={control}
            label="Apellido materno"
            width="100%"
            isUpperCase
            isLoading={loadingReniec[index]}
            variant="secondary"
            hasValidation
          />

          <CustomSelectForms
            name={`arrayLinkageFamily.${index}.relationshipType`}
            control={control}
            label="Tipo de vínculo"
            options={dataTypesRelationships}
            width="100%"
            variant="secondary"
          />
        </div>
      </AccordionDetails>
    </Accordion>
  );
};
