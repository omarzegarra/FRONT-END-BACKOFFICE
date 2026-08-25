import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useGeneralDataJuridical } from "../hooks/useGeneralDataJuridical";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CompanyType } from "@global/constants/enums";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";

export const GeneralDataJuridical = () => {
  const {
    control,
    countriesData,
    dataDocumentTypes,
    errors,
    isPendingDataSunatByRuc,
    watchDocType,
    watchSecuentialCode,
    company,
  } = useGeneralDataJuridical();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <CustomInput
        name="percentageCapital"
        label="Participación porcentual"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="0%"
        errorMessage={errors.percentageCapital?.message}
        errorMessageVariant="stacked"
      />

      <CustomSelectForms
        control={control}
        name="documentType"
        options={dataDocumentTypes}
        width="100%"
        variant="secondary"
        label="Tipo de documento"
        disabled={!!watchSecuentialCode}
      />

      <CustomInput
        name="documentNumber"
        label="Número de documento"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        documentParent={watchDocType}
        disabled={!!watchSecuentialCode}
        errorMessage={errors.documentNumber?.message}
        placeholder="Digite el número de documento"
      />

      <CustomInput
        name="businessName"
        label="Razón social"
        control={control}
        variant="secondary"
        width="100%"
        isUpperCase
        isLoading={isPendingDataSunatByRuc}
        placeholder="Digite razón social"
        hasValidation
        errorMessage={errors.businessName?.message}
      />

      <CustomSearchInput
        control={control}
        name="countryOfResidence"
        options={countriesData}
        width="100%"
        variant="secondary"
        loading={isPendingDataSunatByRuc}
        placeholder="Buscar país de residencia"
        label="País de residencia"
      />

      <CustomInput
        name="address"
        label="Dirección"
        control={control}
        variant="secondary"
        isLoading={isPendingDataSunatByRuc}
        width="100%"
        hasValidation
        isUpperCase
        placeholder="Digite dirección"
        errorMessage={errors.address?.message}
      />

      <CustomSearchInput
        control={control}
        name="constitutionCountry"
        options={countriesData}
        width="100%"
        variant="secondary"
        placeholder="Buscar país de constitución"
        label="País de constitución"
      />

      {company === CompanyType.ST && (
        <CustomPhoneInput
          name="phoneNumber"
          label="Número de celular (Opcional)"
          control={control}
          hasValidation
          errorMessage={errors.phoneNumber?.message}
        />
      )}
    </div>
  );
};
