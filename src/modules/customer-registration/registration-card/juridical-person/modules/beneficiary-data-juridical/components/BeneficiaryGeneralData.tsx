import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { useBeneficiaryGeneralData } from "../hooks/useBeneficiaryGeneralData";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CustomPhoneInput } from "@ui/Atoms/CustomPhoneInput";
import { CompanyType } from "@global/constants/enums";

export const BeneficiaryGeneralData = () => {
  const {
    control,
    isFetchingDocumentReniec,
    dataDocumentTypes,
    secuentialCodeWatch,
    dataBeneficiaryType,
    statusCivilData,
    countriesData,
    companyWatch,
    maritalStatusWatch,
    isFetchingDocumentReniecSpouse,
    errors,
    listLegalRelationships,
    listMaritalRegime,
    watchDocType,
    watchDocTypeSpouse
  } = useBeneficiaryGeneralData();


  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <h2 className="text-xl font-medium">Datos de beneficiario</h2>
        <p className="text-sm">
          Al ingresar el número de documento, el sistema verificará si existe un
          registro previo y autocompletará los datos.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {companyWatch === CompanyType.SAF && (
          <CustomSearchInput
            control={control}
            name="relationshipWithLegalPerson"
            options={listLegalRelationships}
            width="100%"
            variant="secondary"
            placeholder="Buscar relación con persona jurídica"
            label="Relación con persona jurídica"
          />
        )}


        <CustomSelectForms
          control={control}
          name="documentType"
          options={dataDocumentTypes}
          width="100%"
          variant="secondary"
          label="Tipo de documento"
          disabled={Boolean(secuentialCodeWatch)}
        />

        <CustomInput
          name="documentNumber"
          label="Número de documento"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          isUpperCase
          documentParent={watchDocType}
          disabled={Boolean(secuentialCodeWatch)}
          placeholder="Digite el número de documento"
          errorMessage={errors.documentNumber?.message}
        />

        <CustomInput
          name="paternalSurname"
          label="Apellido paterno"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          isUpperCase
          placeholder="Digite apellido paterno"
          isLoading={isFetchingDocumentReniec}
          errorMessage={errors.paternalSurname?.message}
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
          placeholder="Digite apellido materno"
          errorMessage={errors.maternalSurname?.message}
        />

        <CustomInput
          name="names"
          label="Nombres"
          control={control}
          variant="secondary"
          width="100%"
          hasValidation
          isUpperCase
          isLoading={isFetchingDocumentReniec}
          placeholder="Digite nombres"
          errorMessage={errors.names?.message}
        />

        <CustomDatePicker
          control={control}
          name="birthDate"
          width="100%"
          isLoading={isFetchingDocumentReniec}
          label="Fecha de nacimiento"
          floatingLabelText={false}
        />

        {companyWatch === CompanyType.SAF && (
          <CustomSearchInput
            control={control}
            name="nationality"
            options={countriesData}
            width="100%"
            variant="secondary"
            label="Nacionalidad"
            loading={isFetchingDocumentReniec}
            placeholder="Buscar nacionalidad"
          />
        )}

        {companyWatch !== CompanyType.SAB && (
          <CustomSearchInput
            control={control}
            name="countryOfResidence"
            options={countriesData}
            loading={isFetchingDocumentReniec}
            width="100%"
            variant="secondary"
            label="País de residencia"
            placeholder="Buscar país de residencia"
          />
        )}

        {companyWatch === CompanyType.SAF && (
          <>
            <CustomInput
              name="address"
              label="Dirección"
              control={control}
              variant="secondary"
              isLoading={isFetchingDocumentReniec}
              width="100%"
              hasValidation
              isUpperCase
              errorMessage={errors.address?.message}
              placeholder="Digite dirección"
            />

            <CustomSelectForms
              control={control}
              name="maritalStatus"
              options={statusCivilData}
              width="100%"
              isLoading={isFetchingDocumentReniec}
              variant="secondary"
              label="Estado civil"
            />

            {maritalStatusWatch === "C" && (
              <>
                <CustomSelectForms
                  control={control}
                  name="documentTypeSpouse"
                  options={dataDocumentTypes}
                  width="100%"
                  variant="secondary"
                  label="Tipo de documento del cónyuge"
                />

                <CustomInput
                  name="documentNumberSpouse"
                  label="Número de documento del cónyuge"
                  control={control}
                  variant="secondary"
                  width="100%"
                  isUpperCase
                  hasValidation
                  documentParent={watchDocTypeSpouse}
                  errorMessage={errors.documentNumberSpouse?.message}
                  placeholder="Digite el número de documento"
                />

                <CustomInput
                  name="paternalSurnameSpouse"
                  label="Apellido paterno del cónyuge"
                  control={control}
                  variant="secondary"
                  width="100%"
                  isUpperCase
                  hasValidation
                  placeholder="Digite apellido paterno"
                  isLoading={isFetchingDocumentReniecSpouse}
                />

                <CustomInput
                  name="maternalSurnameSpouse"
                  label="Apellido materno del cónyuge"
                  control={control}
                  variant="secondary"
                  width="100%"
                  hasValidation
                  isUpperCase
                  isLoading={isFetchingDocumentReniecSpouse}
                  placeholder="Digite apellido materno"
                />

                <CustomInput
                  name="namesSpouse"
                  label="Nombre del cónyuge"
                  control={control}
                  variant="secondary"
                  width="100%"
                  hasValidation
                  isUpperCase
                  isLoading={isFetchingDocumentReniecSpouse}
                  placeholder="Digite nombres"
                />

                <CustomDatePicker
                  control={control}
                  name="birthDateSpouse"
                  width="100%"
                  isLoading={isFetchingDocumentReniecSpouse}
                  label="Fecha de nacimiento del cónyuge"
                  floatingLabelText={false}
                />

                <CustomSelectForms
                  control={control}
                  name="maritalRegime"
                  options={listMaritalRegime}
                  width="100%"
                  variant="secondary"
                  label="Régimen patrimonial"
                />
              </>
            )}


            <CustomPhoneInput
              name="phone"
              label="Número de celular"
              control={control}
              hasValidation
              errorMessage={errors.phone?.message}
            />

            <CustomInput
              name="email"
              label="Correo electrónico"
              control={control}
              variant="secondary"
              width="100%"
              hasValidation
              errorMessage={errors.email?.message}
              placeholder="Digite correo electronico"
            />
          </>
        )}

        {companyWatch !== CompanyType.ST && (
          <CustomSelectForms
            control={control}
            name="beneficiaryType"
            options={dataBeneficiaryType}
            width="100%"
            variant="secondary"
            label="Tipo de beneficiario"
          />
        )}
      </div>
    </div>
  );
};
