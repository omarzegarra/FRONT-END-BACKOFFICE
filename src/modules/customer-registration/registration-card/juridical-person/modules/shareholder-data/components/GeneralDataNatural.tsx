import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import React from "react";
import { useGeneralDataNarutal } from "../hooks/useGeneralDataNarutal";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CompanyType } from "@global/constants/enums";

export const GeneralDataNatural = () => {
  const {
    control,
    countriesData,
    dataDocumentTypes,
    genresData,
    occupationsData,
    professionsData,
    statusCivilData,
    errors,
    isFetchingDocumentReniec,
    companyWatch,
    listLegalRelationships,
    watchDocType,
    watchSecuentialCode
  } = useGeneralDataNarutal();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <CustomInput
        name="percentageCapital"
        label="Participación porcentual en el capital"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        placeholder="Digite participación porcentual"
        errorMessage={errors.percentageCapital?.message}
        errorMessageVariant="stacked"
      />

      <CustomSearchInput
        control={control}
        name="relationshipWithLegalPerson"
        options={listLegalRelationships}
        width="100%"
        placeholder="Buscar relación con persona jurídica"
        variant="secondary"
        label="Relación con persona jurídica"
      />

      <CustomSelectForms
        control={control}
        name="documentType"
        options={dataDocumentTypes}
        width="100%"
        variant="secondary"
        label="Tipo de documento"
        disabled={Boolean(watchSecuentialCode)}
      />

      <CustomInput
        name="documentNumber"
        label="Número de documento"
        control={control}
        disabled={Boolean(watchSecuentialCode)}
        variant="secondary"
        width="100%"
        errorMessage={errors.documentNumber?.message}
        hasValidation
        isUpperCase
        documentParent={watchDocType}
        placeholder="Digite el número de documento"
      />

      <CustomInput
        name="paternalSurname"
        label="Apellido paterno"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        isUpperCase
        errorMessage={errors.paternalSurname?.message}
        isLoading={isFetchingDocumentReniec}
        placeholder="Digite apellido paterno"
      />

      <CustomInput
        name="maternalSurname"
        label="Apellido materno"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        isUpperCase
        isLoading={isFetchingDocumentReniec}
        errorMessage={errors.maternalSurname?.message}
        placeholder="Digite apellido materno"
      />

      <CustomInput
        name="names"
        label="Nombres"
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        isUpperCase
        errorMessage={errors.names?.message}
        isLoading={isFetchingDocumentReniec}
        placeholder="Digite nombres"
      />

      <CustomSelectForms
        control={control}
        name="gender"
        options={genresData}
        width="100%"
        isLoading={isFetchingDocumentReniec}
        variant="secondary"
        label="Género"
      />

      <CustomSelectForms
        control={control}
        name="maritalStatus"
        options={statusCivilData}
        width="100%"
        variant="secondary"
        label="Estado civil"
        isLoading={isFetchingDocumentReniec}
      />

      <CustomDatePicker
        control={control}
        name="birthDate"
        width="100%"
        label="Fecha de nacimiento"
        floatingLabelText={false}
        isLoading={isFetchingDocumentReniec}
      />

      <CustomSearchInput
        control={control}
        name="countryOfBirth"
        options={countriesData}
        width="100%"
        variant="secondary"
        loading={isFetchingDocumentReniec}
        label="País de nacimiento"
        placeholder="Buscar país de nacimiento"
      />

      <CustomSearchInput
        control={control}
        name="nationality"
        options={countriesData}
        width="100%"
        loading={isFetchingDocumentReniec}
        variant="secondary"
        label="Nacionalidad"
        placeholder="Buscar nacionalidad"
      />

      <CustomSearchInput
        control={control}
        name="countryOfResidence"
        options={countriesData}
        loading={isFetchingDocumentReniec}
        width="100%"
        variant="secondary"
        placeholder="Buscar país de residencia"
        label="País de residencia"
      />

      <CustomInput
        name="address"
        label="Dirección"
        control={control}
        variant="secondary"
        isLoading={isFetchingDocumentReniec}
        width="100%"
        hasValidation
        isUpperCase
        placeholder="Digite dirección"
        errorMessage={errors.address?.message}
      />

      <CustomSearchInput
        control={control}
        name="profession"
        options={professionsData}
        width="100%"
        variant="secondary"
        label="Profesión"
        placeholder="Buscar profesión"
      />

      <CustomSearchInput
        control={control}
        name="occupation"
        options={occupationsData}
        width="100%"
        placeholder="Buscar ocupación"
        variant="secondary"
        label="Ocupación"
      />

      <CustomInput
        name="centerWork"
        label={`Centro de trabajo ${companyWatch === CompanyType.ST ? "(Opcional)" : ""}`}
        control={control}
        variant="secondary"
        width="100%"
        hasValidation
        isUpperCase
        placeholder="Digite centro de trabajo"
        errorMessage={errors.centerWork?.message}
      />

      <CustomInput
        name="charge"
        label="Cargo"
        control={control}
        variant="secondary"
        width="100%"
        isUpperCase
        hasValidation
        placeholder="Digite cargo"
        errorMessage={errors.charge?.message}
      />
    </div>
  );
};
