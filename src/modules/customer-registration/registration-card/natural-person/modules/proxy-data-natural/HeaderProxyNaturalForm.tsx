import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { Control, FieldErrors } from "react-hook-form";
import { ProxyDataNaturalSchema } from "./schema/proxy-data-natura.schema";
import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { CountryCode } from "@global/constants/enums";

interface Props {
  nationality: string;
  control: Control<ProxyDataNaturalSchema>;
  errors?: FieldErrors<ProxyDataNaturalSchema>;
  documentTypes?: ISelectOptionGlobal[];
  maritalStatus?: ISelectOptionGlobal[];
  countries?: ISelectOptionGlobal[];
  departments?: ISelectOptionGlobal[];
  provinces?: ISelectOptionGlobal[];
  districts?: ISelectOptionGlobal[];
  occupations?: ISelectOptionGlobal[];
  genresData?: ISelectOptionGlobal[];
  watchDocType?: string;
  isLoadingReniec?: boolean;
}

export const HeaderProxyNaturalForm = ({
  nationality,
  control,
  errors,
  watchDocType,
  isLoadingReniec,
  countries = [],
  departments = [],
  districts = [],
  documentTypes = [],
  maritalStatus = [],
  occupations = [],
  provinces = [],
  genresData = [],
}: Props) => {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
      <CustomSelectForms
        name="documentType"
        options={documentTypes}
        label="Tipo de Documento"
        control={control}
        variant="secondary"
        width="100%"
      />

      <CustomInput
        name="documentNumber"
        label="Nro. de Documento"
        control={control}
        disabled={!watchDocType}
        variant="secondary"
        hasValidation
        width="100%"
        errorMessage={errors?.documentNumber?.message}
        placeholder="Digite el Nro. de Documento"
        documentParent={watchDocType}
      />

      <CustomInput
        name="paternalSurname"
        label="Apellido Paterno"
        control={control}
        isLoading={isLoadingReniec}
        variant="secondary"
        width="100%"
        isUpperCase
        hasValidation
        errorMessage={errors?.paternalSurname?.message}
        placeholder="Digite el Apellido paterno"
      />

      <CustomInput
        name="maternalSurname"
        label="Apellido Materno"
        isLoading={isLoadingReniec}
        control={control}
        isUpperCase
        variant="secondary"
        width="100%"
        errorMessage={errors?.maternalSurname?.message}
        placeholder="Digite el Apellido materno"
      />

      <CustomInput
        name="firstName"
        label="Nombres"
        hasValidation
        control={control}
        variant="secondary"
        width="100%"
        isUpperCase
        isLoading={isLoadingReniec}
        errorMessage={errors?.firstName?.message}
        placeholder="Digite los nombres"
      />

      <CustomMultipleSelect
        control={control}
        name="nationality"
        label="Nacionalidad"
        items={countries}
        isMultiSelect={false}
        placeholder="--Seleccione--"
        height="h-[50px]"
        isLoading={isLoadingReniec}
      />

      <CustomMultipleSelect
        control={control}
        name="birthCountry"
        label="País de Nacimiento"
        items={countries}
        isMultiSelect={false}
        placeholder="--Seleccione--"
        height="h-[50px]"
        isLoading={isLoadingReniec}
      />

      <CustomDatePicker
        control={control}
        name="birthDate"
        label="Fecha de Nacimiento"
        width="100%"
        floatingLabelText={false}
        hasValidation
        isLoading={isLoadingReniec}
        errorMessage={errors?.birthDate?.message}
      />

      <CustomSelectForms
        control={control}
        name="maritalStatus"
        label="Estado Civil (Que figura en el DNI)"
        options={maritalStatus}
        variant="secondary"
        width="100%"
        isLoading={isLoadingReniec}
      />

      <CustomSelectForms
        control={control}
        name="genre"
        label="Género: "
        options={genresData}
        variant="secondary"
        width="100%"
        isLoading={isLoadingReniec}
      />

      <CustomInput
        name="address"
        label="Dirección del Domicilio"
        hasValidation
        control={control}
        variant="secondary"
        isLoading={isLoadingReniec}
        width="100%"
        isUpperCase
        errorMessage={errors?.address?.message}
        placeholder="Digite los nombres"
      />
      {nationality === CountryCode.PERU && (
        <>
          <CustomMultipleSelect
            name="department"
            label="Departamento"
            items={departments}
            control={control}
            isMultiSelect={false}
            height="h-[50px]"
            isLoading={isLoadingReniec}
            placeholder="--Seleccione--"
          />

          <CustomMultipleSelect
            name="province"
            label="Provincia"
            items={provinces}
            control={control}
            isMultiSelect={false}
            height="h-[50px]"
            isLoading={isLoadingReniec}
            placeholder="--Seleccione--"
          />

          <CustomMultipleSelect
            name="district"
            label="Distrito"
            items={districts}
            control={control}
            isLoading={isLoadingReniec}
            isMultiSelect={false}
            height="h-[50px]"
            placeholder="--Seleccione--"
          />
        </>
      )}
      <CustomPhoneInput
        control={control}
        name="phone"
        label="Nro. de Celular"
        errorMessage={errors?.phone?.message}
      />

      <CustomInput
        name="email"
        label="Email"
        hasValidation
        control={control}
        variant="secondary"
        width="100%"
        errorMessage={errors?.email?.message}
        placeholder="Digite el email"
      />

      <CustomSelectForms
        name="profession"
        options={occupations}
        label="Profesión:"
        control={control}
        variant="secondary"
        width="100%"
      />
    </div>
  );
};
