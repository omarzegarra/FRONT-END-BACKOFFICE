import { Control, FieldErrors, UseFormWatch } from "react-hook-form";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { FormAdditionalDataSchema } from "../schema/form-aditonal-data.schema";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { useEffect, useRef } from "react";
import { PopoverPep } from "../../linkage-data/components/PopoverPep";
import { PopoverBeneficiary } from "../../linkage-data/components/PopoverBeneficiary";
import { CustomInputOptionSelector } from "@ui/Atoms/BooleanOptionSelector/CustomInputOptionSelector";
import { cn } from "@global/utils/mergeClasses";
import { LinkageList } from "../../linkage-data/components/LinkageList";

interface HeaderAditionalDataProps {
  control: Control<FormAdditionalDataSchema>;
  errors: FieldErrors<FormAdditionalDataSchema>;
  watchMaritalStatus?: string;
  genresData?: ISelectOptionGlobal[];
  countriesData?: ISelectOptionGlobal[];
  statusCivilData?: ISelectOptionGlobal[];
  documentTypeData?: ISelectOptionGlobal[];
  watch: UseFormWatch<FormAdditionalDataSchema>;
  getDataReniec?: (docType: string, docNumber: string) => void;
  loadingReniec?: boolean;
  dataDocuments: ISelectOptionGlobal[],
  isFetchingDocumentReniec?: boolean;
  dataTypesRelationships?: ISelectOptionGlobal[];
  isPendingDataSunatByRuc?: boolean;
  loadingReniecFamiliarVinculation?: Record<number, boolean>;
  getReniecData?: (docType: string, docNumber: string, index: number) => void;
  loadingSunatJuridicalVinculation?: Record<number, boolean>;
  getSunatData?: (ruc: string, index: number) => void;
  dataTypesVinculationPj?: ISelectOptionGlobal[];
}

export const HeaderAditionalData = ({
  control,
  errors,
  watchMaritalStatus,
  countriesData,
  genresData,
  statusCivilData,
  documentTypeData,
  watch,
  getDataReniec,
  loadingReniec,
  dataDocuments,
  isFetchingDocumentReniec,
  dataTypesRelationships,
  isPendingDataSunatByRuc,
  loadingReniecFamiliarVinculation,
  getReniecData,
  loadingSunatJuridicalVinculation,
  getSunatData,
  dataTypesVinculationPj
}: HeaderAditionalDataProps) => {
  const watchDocType = watch("docTypeSpouse");
  const watchDocNumber = watch("docNumberSpouse");

  const watchisPEPSpouse = watch("isPEP");
  const watchTypeLinkageSpouse = watch("typeLinkage");

  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getDataReniec(watchDocType, watchDocNumber);
  }, [watchDocType, watchDocNumber]);

  return (
    <div className="w-full flex flex-1 gap-8 items-center justify-between flex-col">
      <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-3 lg:gap-y-5 lg:gap-x-9">
        <CustomSelectForms
          control={control}
          name="gender"
          label="Género"
          options={genresData}
          variant="secondary"
          width="100%"
        />
        <CustomMultipleSelect
          control={control}
          name="nationality"
          label="Nacionalidad 1"
          items={countriesData}
          isMultiSelect={false}
          placeholder="--Seleccione--"
          height="h-[50px]"
        />
        <CustomMultipleSelect
          control={control}
          name="secondNationality"
          label="Nacionalidad 2 (Campo no obligatorio)"
          items={countriesData}
          isMultiSelect={false}
          placeholder="--Seleccione--"
          height="h-[50px]"
        />
        <CustomMultipleSelect
          control={control}
          name="birthCountry"
          label="País de Nacimiento"
          items={countriesData}
          isMultiSelect={false}
          placeholder="--Seleccione--"
          height="h-[50px]"
        />
        <CustomDatePicker
          control={control}
          name="birthDate"
          label="Fecha de Nacimiento"
          width="100%"
          floatingLabelText={false}
          hasValidation
          maxDate={new Date()}
          errorMessage={errors?.birthDate?.message}
        />
        <CustomSelectForms
          control={control}
          name="maritalStatus"
          label="Estado Civil"
          options={statusCivilData}
          variant="secondary"
          width="100%"
        />

        {watchMaritalStatus == "C" && (
          <>
            <CustomSelectForms
              control={control}
              name="docTypeSpouse"
              label="Tipo de documento del cónyuge"
              options={documentTypeData}
              variant="secondary"
              width="100%"
            />
            <CustomInput
              control={control}
              name="docNumberSpouse"
              label="Número de documento del cónyuge"
              variant="secondary"
              width="100%"
              errorMessage={errors.docNumberSpouse?.message}
              hasValidation
              disabled={!watch("docTypeSpouse")}
              documentParent={watchDocType}
            />
            <CustomInput
              control={control}
              name="paternalSurnameSpouse"
              label="Apellido Paterno del Cónyuge"
              variant="secondary"
              width="100%"
              isLoading={loadingReniec}
              errorMessage={errors.paternalSurnameSpouse?.message}
              hasValidation
              isUpperCase
            />
            <CustomInput
              control={control}
              name="maternalSurnameSpouse"
              label="Apellido Materno del cónyuge"
              variant="secondary"
              width="100%"
              isLoading={loadingReniec}
              errorMessage={errors.maternalSurnameSpouse?.message}
              hasValidation
              isUpperCase
            />
            <CustomInput
              control={control}
              name="firstNameSpouse"
              label="Nombres del cónyuge"
              variant="secondary"
              width="100%"
              isLoading={loadingReniec}
              errorMessage={errors.firstNameSpouse?.message}
              hasValidation
              isUpperCase
            />
            <CustomSelectForms
              control={control}
              name="genderSpouse"
              label="Género del cónyuge"
              options={genresData}
              variant="secondary"
              width="100%"
            />
            <CustomMultipleSelect
              control={control}
              name="countryBornSpouse"
              label="País de Nacimiento del cónyuge"
              items={countriesData}
              isMultiSelect={false}
              placeholder="--Seleccione--"
              height="h-[50px]"
            />
            <CustomMultipleSelect
              control={control}
              name="nationalitySpouse"
              label="Nacionalidad del cónyuge"
              items={countriesData}
              isMultiSelect={false}
              placeholder="--Seleccione--"
              height="h-[50px]"
            />
            <CustomMultipleSelect
              control={control}
              name="residenceCountrySpouse"
              label="País de Residencia del cónyuge"
              items={countriesData}
              isMultiSelect={false}
              placeholder="--Seleccione--"
              height="h-[50px]"
            />

            <CustomDatePicker
              control={control}
              name="birthDateSpouse"
              label="Fecha de Nacimiento del Cónyuge"
              width="100%"
              floatingLabelText={false}
              errorMessage={errors?.birthDateSpouse?.message}
              hasValidation
              maxDate={new Date()}
            />


          </>
        )}

        {watchMaritalStatus == "C" &&
          <>
            <CustomInputOptionSelector
              control={control}
              name="isPEP"
              label="¿El cónyuge es una persona expuesta políticamente(PEP)?"
              className="w-full text-xs"
              popoverElement={<PopoverPep />}
            />
          </>}

        <RadioGroupForm
          name="beneficiary"
          control={control}
          options={[
            { value: "P", label: "Es propio" },
            { value: "T", label: "No es propio" },
          ]}
          label="¿Es beneficiario final?"
          popoverElement={<PopoverBeneficiary />}
        />
      </div>
      {/* {watchTypeLinkageSpouse && watchisPEPSpouse === "1" && watchMaritalStatus === "C" && (
        <div className="w-full rounded-lg border border-[#CBCCCC]">
          <h5 className="text-center font-medium text-[13px] text-blue-400 py-4 bg-[#F7F7F7]">
            TIPO DE VINCULACIÓN
          </h5>
          <div className={cn("grid grid-cols-1", {
            "xl:grid-cols-2": watchTypeLinkageSpouse === "3"
          })}>
            {(watchTypeLinkageSpouse === "1" || watchTypeLinkageSpouse === "3") && (
              <LinkageTypesSpouseForm
                errors={errors}
                documentTypesData={dataDocuments}
                isLoadingDataReniec={isFetchingDocumentReniec}
                dataTypesRelationships={dataTypesRelationships}
                control={control}
                documentParent={watchDocType}
              />
            )}
            {
              (watchTypeLinkageSpouse === "2" || watchTypeLinkageSpouse === "3") && (
                <LinkageTypeJuridicalSpouseForm
                  control={control}
                  errors={errors}
                  isPendingDataSunatByRuc={isPendingDataSunatByRuc}
                />
              )
            }
          </div>
        </div>
      )} */}
    </div>
  );
};
