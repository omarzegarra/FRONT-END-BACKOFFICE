import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { WrapperChildSteps } from "modules/customer-registration/registration-card/juridical-person/components/WrapperChildSteps";
import { useFormContext } from "react-hook-form";
import { GeneralDataJuridical } from "../schemas/general-data-juridical.schema";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CompanyType, CountryCode } from "@global/constants/enums";

interface Props {
  accountsData: ISelectOptionGlobal[];
  countries: ISelectOptionGlobal[];
  departments: ISelectOptionGlobal[];
  provinces: ISelectOptionGlobal[];
  districts: ISelectOptionGlobal[];
  isPendingDataSunatByRuc: boolean;
  isDisabledFields: boolean;
  documentTypesJuridical: ISelectOptionGlobal[];
  company: string;
}

export const IdentificationOwner = ({
  accountsData,
  countries,
  departments,
  provinces,
  districts,
  isDisabledFields,
  isPendingDataSunatByRuc,
  documentTypesJuridical,
  company,
}: Props) => {
  const {
    control,
    watch,
    formState: { errors },
  } = useFormContext<GeneralDataJuridical>();

  const inscriptionCountryWatch = watch("inscriptionCountry");
  const constitutionCountryWatch = watch("constitutionCountry");
  const accountTypeWatch = watch("accountType");
  const tinIndicatorWatch = watch("tinIndicator");
  const tinNumberWatch = watch("tinNumber");

  // Declaración de Residencia Fiscal: solo SAF con país de constitución
  // distinto de PE (y ya seleccionado).
  const showTaxResidence =
    company === CompanyType.SAF &&
    !!constitutionCountryWatch &&
    constitutionCountryWatch !== CountryCode.PERU;

  return (
    <WrapperChildSteps title="Identificación del titular">
      <CustomSelectForms
        name="documentType"
        label="Tipo de documento"
        variant="secondary"
        control={control}
        options={documentTypesJuridical}
        width="100%"
        hasErrorMessage
        errorMessage={errors.documentType?.message}
        errorMessageVariant="stacked"
      />

      <CustomInput
        name="documentNumber"
        label="Número de documento"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        documentParent={watch("documentType")}
        errorMessageVariant="stacked"
        placeholder="Digite el número de documento"
        errorMessage={errors.documentNumber?.message}
      />

      <CustomSearchInput
        name="constitutionCountry"
        label="País de constitución"
        variant="secondary"
        control={control}
        options={countries}
        width="100%"
        hasErrorMessage
        errorMessageVariant="stacked"
        infoMessage={errors.constitutionCountry?.message}
        placeholder="Buscar país de constitución"
      />

      {constitutionCountryWatch === "PE" && (
        <CustomSelectForms
          name="accountType"
          control={control}
          label="Tipo de empresa"
          variant="secondary"
          options={accountsData}
          width="100%"
          hasErrorMessage
          errorMessage={errors.accountType?.message}
          errorMessageVariant="stacked"
        />
      )}

      {accountTypeWatch === "11" && (
        <CustomInput
          name="otherAccountType"
          label="Otro tipo de empresa"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          maxLength={50}
          errorMessage={errors.otherAccountType?.message}
          errorMessageVariant="stacked"
          placeholder="Digite el tipo de empresa"
          isUpperCase
        />
      )}

      {showTaxResidence && (
        <>
          <CustomInput
            name="tinNumber"
            label="TIN (Número de identificación del contribuyente en el país de su residencia)"
            control={control}
            variant="secondary"
            width="100%"
            type="number"
            hasValidation
            disabled={!!tinIndicatorWatch}
            errorMessage={errors.tinNumber?.message}
            errorMessageVariant="stacked"
            placeholder="Número de identificación fiscal"
            labelClassName="block min-h-[34px] leading-tight"
          />

          <CustomSelectForms
            name="tinIndicator"
            label="Si no cuenta con un TIN, indique el motivo correspondiente:"
            control={control}
            variant="secondary"
            width="100%"
            options={[
              { value: "0", label: "El país no emite TIN" },
              {
                value: "1",
                label:
                  "El titular de la cuenta está imposibilitado para obtener un TIN",
              },
              {
                value: "2",
                label:
                  "El país no exige que una Institución recolecte e informe el TIN",
              },
            ]}
            disabled={!!tinNumberWatch}
            disabledDefaultValue={false}
            hasErrorMessage
            errorMessage={errors.tinIndicator?.message}
            errorMessageVariant="stacked"
            labelClassName="block min-h-[34px] leading-tight"
          />

          {tinIndicatorWatch === "1" && (
            <CustomInput
              name="tinDescription"
              label="Indique el motivo"
              control={control}
              variant="secondary"
              width="100%"
              hasValidation
              isUpperCase
              errorMessage={errors.tinDescription?.message}
              errorMessageVariant="stacked"
              placeholder="Indique el motivo"
              labelClassName="block min-h-[34px] leading-tight"
            />
          )}
        </>
      )}

      <CustomInput
        name="socialReason"
        label="Denominación o razón social"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        errorMessageVariant="stacked"
        isLoading={isPendingDataSunatByRuc}
        errorMessage={errors.socialReason?.message}
        placeholder="Digite la denominación o razón social"
        isUpperCase
      />

      <CustomInput
        name="commercialName"
        label="Nombre comercial (Opcional)"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        errorMessage={errors.commercialName?.message}
        errorMessageVariant="stacked"
        placeholder="Digite el nombre comercial"
        isUpperCase
      />

      <CustomSearchInput
        name="inscriptionCountry"
        label="País de inscripción"
        variant="secondary"
        control={control}
        options={countries}
        width="100%"
        hasErrorMessage
        infoMessage={errors.inscriptionCountry?.message}
        errorMessageVariant="stacked"
        placeholder="Buscar país de inscripción"
      />

      {inscriptionCountryWatch === "PE" && (
        <>
          <CustomSearchInput
            name="department"
            label="Departamento"
            variant="secondary"
            control={control}
            options={departments}
            loading={isPendingDataSunatByRuc}
            width="100%"
            placeholder="Buscar departamento"
            hasErrorMessage
            infoMessage={errors.department?.message}
            errorMessageVariant="stacked"
          />

          <CustomSearchInput
            name="province"
            label="Provincia"
            variant="secondary"
            control={control}
            options={provinces}
            width="100%"
            loading={isPendingDataSunatByRuc}
            placeholder="Buscar provincia"
            hasErrorMessage
            infoMessage={errors.province?.message}
            errorMessageVariant="stacked"
          />

          <CustomSearchInput
            name="district"
            label="Distrito"
            variant="secondary"
            control={control}
            options={districts}
            width="100%"
            hasErrorMessage
            infoMessage={errors.district?.message}
            errorMessageVariant="stacked"
            loading={isPendingDataSunatByRuc}
            placeholder="Buscar distrito"
          />
        </>
      )}

      <CustomInput
        name="address"
        label="Dirección"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        isLoading={isPendingDataSunatByRuc}
        errorMessage={errors.address?.message}
        placeholder="Digite dirección"
        errorMessageVariant="stacked"
        isUpperCase
      />

      <CustomDatePicker
        name="constitutionDate"
        label="Fecha de constitución"
        control={control}
        width="100%"
        floatingLabelText={false}
        errorMessageVariant="stacked"
        errorMessage={errors.constitutionDate?.message}
        hasValidation
      />

      <CustomInput
        name="inscriptionNumber"
        label="N° de partida registral"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        maxLength={20}
        placeholder="Digite número de partida registral"
        errorMessage={errors.inscriptionNumber?.message}
        errorMessageVariant="stacked"
      />

      <CustomInput
        name="corporateEmail"
        label="Correo corporativo"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        errorMessageVariant="stacked"
        errorMessage={errors.corporateEmail?.message}
        placeholder="Digite correo corporativo"
      />

      <CustomPhoneInput
        name="phoneNumber"
        label="Número fijo o celular"
        control={control}
        hasValidation
        errorMessageVariant="stacked"
        errorMessage={errors.phoneNumber?.message}
      />
    </WrapperChildSteps>
  );
};
