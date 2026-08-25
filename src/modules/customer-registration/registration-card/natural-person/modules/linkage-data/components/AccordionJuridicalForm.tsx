import { ArrowDownIcon } from "@global/icons";
import TrashIcon from "@global/icons/modules/TrashIcon";
import { Accordion, AccordionDetails, AccordionSummary, Typography } from "@mui/material";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { useStoresNaturalSteps } from "modules/customer-registration/hooks/useStoresNaturalSteps";
import { UseFormWatch, useWatch, WatchInternal } from "react-hook-form";
import { LinkageDataSchema } from "../schema/linkage-data.schema";
import { useEffect, useRef } from "react";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
interface AccordionJuridicalFormProps {
  index: number;
  control: any;
  errors: any;
  remove: (index: number) => void;
  loadingSunat?: Record<number, boolean>;
  getSunatData?: (ruc: string, index: number) => void;
  dataTypesVinculationPj: ISelectOptionGlobal[];
}
export const AccordionJuridicalForm = ({ index, remove, control, errors ,loadingSunat, getSunatData, dataTypesVinculationPj }: AccordionJuridicalFormProps) => {

    const watchRuc = useWatch({
      control: control,
      name: `arrayLinkageJuridical.${index}.ruc`,
    });
    const previousDocRef = useRef<Record<number, string>>({});
    const isFirstRender = useRef(true);

    useEffect(() => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      const key = `${watchRuc}`;
      if (previousDocRef.current[index] === key) return;

      getSunatData(watchRuc, index);
      previousDocRef.current[index] = key;
    }, [watchRuc]);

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
						Persona Jurídica o Ente Jurídico {index + 1}
					</Typography>
					{index > 0 && (
						<div onClick={() => remove(index)}>
							<TrashIcon width={20}/>
						</div>
					)}
				</div>
			</AccordionSummary>

      <AccordionDetails>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <CustomInput
            name={`arrayLinkageJuridical.${index}.ruc`}
            control={control}
            label="RUC"
            errorMessage={errors?.arrayLinkageJuridical?.[index]?.ruc?.message}
            width="100%"
            variant="secondary"
            hasValidation
          />

          <CustomInput
            name={`arrayLinkageJuridical.${index}.businessName`}
            control={control}
            label="Razón Social"
            width="100%"
            isLoading={loadingSunat[index]}
            variant="secondary"
            hasValidation
          />

          <CustomInput
            name={`arrayLinkageJuridical.${index}.participationPercentage`}
            control={control}
            label="% Participación"
            width="100%"
            variant="secondary"
            hasValidation
          />
        </div>
      </AccordionDetails>
    </Accordion>
  );
};
