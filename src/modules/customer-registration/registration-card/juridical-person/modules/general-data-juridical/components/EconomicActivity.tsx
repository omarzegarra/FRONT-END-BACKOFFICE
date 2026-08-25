import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { RadioGroupForm } from "@ui/Atoms/RadioGroupForm";
import { WrapperChildSteps } from "modules/customer-registration/registration-card/juridical-person/components/WrapperChildSteps";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { PopoverInstitutionalInvestor } from "./PopoverInstitutionalInvestor";
import { CONFIRMATION_CHOICES } from "modules/customer-registration/consts/mocks";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CompanyType } from "@global/constants/enums";
import { PopoverIsRequiredUIF } from "./PopoverIsRequiredUIF";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema";
import { useTypeClientStore } from "modules/customer-registration/registration-card/client-type/store/useTypeClientStore";

interface Props {
  countries: ISelectOptionGlobal[];
  socialPurpose: ISelectOptionGlobal[];
  contributingStates: ISelectOptionGlobal[];
  taxSituations: ISelectOptionGlobal[];
  taxpayersStates: ISelectOptionGlobal[];
}

export const EconomicActivity = ({
  countries,
  contributingStates,
  socialPurpose,
  taxSituations,
  taxpayersStates,
}: Props) => {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<GeneralDataJuridical>();

  const companyWatch = watch("company");
  const constitutionDateWatch = watch("constitutionDate");
  const typeClientST = useTypeClientStore((state) => state.initialValues.typeClient);
  const isFideicomisario = companyWatch === CompanyType.ST && typeClientST === "1";

  useEffect(() => {
    if (companyWatch !== CompanyType.ST) return;

    if (isFideicomisario) {
      if (!watch("isInstitutionalInvestor")) {
        setValue("isInstitutionalInvestor", "1", { shouldValidate: true });
      }
    } else {
      setValue("isInstitutionalInvestor", "", { shouldValidate: false });
    }
  }, [isFideicomisario, companyWatch]);

  return (
    <WrapperChildSteps title="Actividad Económica">
      <CustomDatePicker
        name="startActivityDate"
        label="Fecha de inicio de actividades"
        control={control}
        width="100%"
        floatingLabelText={false}
        hasValidation
        minDate={constitutionDateWatch}
        errorMessage={errors.startActivityDate?.message}
        errorMessageVariant="stacked"
      />

      <CustomSearchInput
        name="economicActivity"
        label="Objeto social o actividad económica"
        variant="secondary"
        control={control}
        options={socialPurpose}
        width="100%"
        hasErrorMessage
        infoMessage={errors.economicActivity?.message}
        errorMessageVariant="stacked"
        placeholder="Buscar objeto social o actividad económica"
      />

      <CustomSearchInput
        name="developmentCountry"
        label="País de desarrollo de actividades principales"
        variant="secondary"
        control={control}
        options={countries}
        width="100%"
        hasErrorMessage
        infoMessage={errors.developmentCountry?.message}
        errorMessageVariant="stacked"
        placeholder="Buscar país de desarrollo de actividades principales"
      />

      <CustomSelectForms
        name="taxpayerState"
        label="Estado de contribuyente"
        variant="secondary"
        control={control}
        options={contributingStates}
        width="100%"
        hasErrorMessage
        errorMessageVariant="stacked"
        errorMessage={errors.taxpayerState?.message}
      />

      <CustomSelectForms
        name="taxpayerCondition"
        label="Condición del contribuyente"
        variant="secondary"
        control={control}
        options={taxpayersStates}
        width="100%"
        hasErrorMessage
        errorMessageVariant="stacked"
        errorMessage={errors.taxpayerCondition?.message}
      />

      {companyWatch !== CompanyType.ST && (
        <CustomSelectForms
          name="taxSituation"
          label="Situación tributaria"
          variant="secondary"
          control={control}
          options={taxSituations}
          width="100%"
          hasErrorMessage
          errorMessageVariant="stacked"
          errorMessage={errors.taxSituation?.message}
        />
      )}

      {companyWatch === CompanyType.ST && (
        <>
          <RadioGroupForm
            name="isRequiredUIF"
            control={control}
            options={CONFIRMATION_CHOICES}
            errorMessageVariant="stacked"
            label="¿Es sujeto obligado ante la UIF?"
            popoverElement={<PopoverIsRequiredUIF />}
            errorMessage={errors.isRequiredUIF?.message}
          />

          <RadioGroupForm
            name="complianceOfficer"
            control={control}
            options={CONFIRMATION_CHOICES}
            label="¿Tiene Oficial de Cumplimiento?"
            errorMessage={errors.complianceOfficer?.message}
            errorMessageVariant="stacked"
          />
        </>
      )}

      {(companyWatch !== CompanyType.ST || isFideicomisario) && (
        <RadioGroupForm
          name="isInstitutionalInvestor"
          control={control}
          options={[{ value: "1", label: "SI" }, { value: "2", label: "NO" }]}
          label="¿Es usted inversionista institucional?"
          popoverElement={<PopoverInstitutionalInvestor />}
          errorMessage={errors.isInstitutionalInvestor?.message}
          errorMessageVariant="stacked"
        />
      )}
    </WrapperChildSteps>
  );
};
