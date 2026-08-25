import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useProxyDataForm } from "../hooks/useProxyDataForm";
import { CompanyType } from "@global/constants/enums";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";

export const ProxyDataForm = () => {
  const {
    control,
    errors,
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    isFetchingDocumentReniec,
    genresData,
    statusCivilData,
    departmentWatch,
    isFetchingDepartments,
    isFetchingDistrict,
    isFetchingProvinces,
    provinceWatch,
    countryWatch,
    occupationsData,
    professionsData,
    companyWatch,
    dataDocumentTypes,
    nationalitySecondWatch,
    secuentialCodeWatch,
    documentTypeWatch,
    documentNumberSecondNationality
  } = useProxyDataForm();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-medium">Datos de apoderado</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <CustomSelectForms
          control={control}
          name="documentType"
          options={dataDocumentTypes}
          width="100%"
          variant="secondary"
          label="Tipo de documento"
          disabled={Boolean(secuentialCodeWatch)}
          errorMessage={errors.documentType?.message}
          hasErrorMessage
          errorMessageVariant="stacked"
        />

        <CustomInput
          name="documentNumber"
          label="Número de documento"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          disabled={Boolean(secuentialCodeWatch)}
          documentParent={documentTypeWatch}
          isUpperCase
          placeholder="Digite el número de documento"
          errorMessage={errors.documentNumber?.message}
          errorMessageVariant="stacked"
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
          placeholder="Digite apellido paterno"
          isLoading={isFetchingDocumentReniec}
          errorMessageVariant="stacked"
        />

        <CustomInput
          name="maternalSurname"
          label="Apellido materno"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          isUpperCase
          errorMessage={errors.maternalSurname?.message}
          isLoading={isFetchingDocumentReniec}
          placeholder="Digite apellido materno"
          errorMessageVariant="stacked"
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
          errorMessageVariant="stacked"
        />

        <CustomSelectForms
          control={control}
          name="gender"
          options={genresData}
          width="100%"
          isLoading={isFetchingDocumentReniec}
          variant="secondary"
          label="Genero"
          errorMessage={errors.gender?.message}
          errorMessageVariant="stacked"
          hasErrorMessage
        />

        <CustomSelectForms
          control={control}
          name="maritalStatus"
          options={statusCivilData}
          width="100%"
          isLoading={isFetchingDocumentReniec}
          variant="secondary"
          label="Estado civil"
          errorMessage={errors.maritalStatus?.message}
          errorMessageVariant="stacked"
          hasErrorMessage
        />

        <CustomDatePicker
          control={control}
          name="birthDate"
          width="100%"
          isLoading={isFetchingDocumentReniec}
          label="Fecha de nacimiento"
          floatingLabelText={false}
          errorMessage={errors.birthDate?.message}
          errorMessageVariant="stacked"
          hasValidation
        />

        <CustomSelectForms
          control={control}
          name="countryOfBirth"
          options={countriesData}
          width="100%"
          variant="secondary"
          isLoading={isFetchingDocumentReniec}
          label="País de nacimiento"
          errorMessage={errors.countryOfBirth?.message}
          errorMessageVariant="stacked"
          hasErrorMessage
        />

        <CustomSearchInput
          control={control}
          name="nationality"
          options={countriesData}
          width="100%"
          variant="secondary"
          label="Nacionalidad"
          placeholder="Buscar nacionalidad"
          infoMessage={errors.nationality?.message}
          errorMessageVariant="stacked"
          hasErrorMessage
        />

        <CustomSearchInput
          control={control}
          name="countryOfResidence"
          options={countriesData}
          width="100%"
          variant="secondary"
          label="País de residencia"
          placeholder="Buscar país de residencia"
          infoMessage={errors.countryOfResidence?.message}
          errorMessageVariant="stacked"
          hasErrorMessage
        />

        {countryWatch === "PE" && (
          <>
            <CustomSearchInput
              control={control}
              name="department"
              options={departmentsData}
              width="100%"
              loading={isFetchingDocumentReniec}
              variant="secondary"
              placeholder="Buscar departamento"
              label="Departamento"
              infoMessage={errors.department?.message}
              errorMessageVariant="stacked"
              hasErrorMessage
            />

            <CustomSearchInput
              control={control}
              name="province"
              disabled={!departmentWatch}
              options={provincesData}
              width="100%"
              loading={isFetchingDocumentReniec}
              variant="secondary"
              label="Provincia"
              placeholder="Buscar provincia"
              infoMessage={errors.province?.message}
              errorMessageVariant="stacked"
              hasErrorMessage
            />

            <CustomSearchInput
              control={control}
              name="district"
              disabled={!provinceWatch}
              options={districtData}
              width="100%"
              loading={isFetchingDocumentReniec}
              variant="secondary"
              label="Distrito"
              placeholder="Buscar distrito"
              infoMessage={errors.district?.message}
              errorMessageVariant="stacked"
              hasErrorMessage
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
          isUpperCase
          placeholder="Digite dirección"
          errorMessage={errors.address?.message}
          errorMessageVariant="stacked"
        />

        <div className="space-y-1">
          <CustomSearchInput
            control={control}
            name="nationalitySecond"
            options={countriesData}
            width="100%"
            variant="secondary"
            placeholder="Buscar nacionalidad"
            label="Segunda nacionalidad (Opcional)"
            infoMessage={errors.nationalitySecond?.message}
            errorMessageVariant="stacked"
            hasErrorMessage
          />
          <span className="text-xs text-zinc-500">
            Complete este campo solo si cuenta con una segunda nacionalidad.
          </span>
        </div>

        {nationalitySecondWatch && (
          <>
            <CustomSelectForms
              control={control}
              name="documentTypeSecondNationality"
              options={dataDocumentTypes}
              width="100%"
              variant="secondary"
              label="Tipo de documento de segunda nacionalidad"
              errorMessage={errors.documentTypeSecondNationality?.message}
              errorMessageVariant="stacked"
              hasErrorMessage
            />

            <CustomInput
              name="documentNumberSecondNationality"
              label="Número de documento de segunda nacionalidad"
              control={control}
              variant="secondary"
              width="100%"
              hasValidation
              documentParent={documentNumberSecondNationality}
              errorMessage={errors.documentNumberSecondNationality?.message}
              errorMessageVariant="stacked"
              placeholder="Digite el número de documento"
            />
          </>
        )}

        <CustomPhoneInput
          name="phone"
          label="Numero de celular"
          control={control}
          hasValidation
          errorMessage={errors.phone?.message}
          errorMessageVariant="stacked"
        />

        <CustomInput
          name="email"
          label="Correo electrónico"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          placeholder="Digite correo electronico"
          errorMessage={errors.email?.message}
          errorMessageVariant="stacked"
        />

        {companyWatch !== CompanyType.SAB && (
          <>
            <CustomSearchInput
              control={control}
              name="profession"
              options={professionsData}
              width="100%"
              variant="secondary"
              label="Profesión"
              hasErrorMessage
              placeholder="Buscar profesión"
              infoMessage={errors.profession?.message}
              errorMessageVariant="stacked"
            />

            <CustomSearchInput
              control={control}
              name="occupation"
              options={occupationsData}
              width="100%"
              variant="secondary"
              label="Ocupación"
              placeholder="Buscar ocupación"
              infoMessage={errors.occupation?.message}
              errorMessageVariant="stacked"
              hasErrorMessage
            />

            <CustomInput
              name="charge"
              label="Cargo"
              control={control}
              variant="secondary"
              width="100%"
              hasValidation
              isUpperCase
              placeholder="Digite cargo"
              errorMessage={errors.charge?.message}
              errorMessageVariant="stacked"
            />
          </>
        )}
      </div>
    </div>
  );
};
