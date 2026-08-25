"use client";

import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { HeaderStaticSteps } from "modules/customer-registration/shared/HeaderStaticSteps";
import { useIdentificationData } from "./useIdentificationData";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { FormProvider } from "react-hook-form";

export const IdentificationData = () => {
  const {
    handleSubmit,
    formIdenPatrimony,
    control,
    errors,
    isValid,
    dataDocuments,
    countriesData,
		isFetchingCountriesData,
		isFetchingDocumentTypes
  } = useIdentificationData();

  return (
    <FormProvider {...formIdenPatrimony}>
      <HeaderStaticSteps title="Identificación del cliente" />

      <form
        className="w-full flex flex-1 gap-8 items-center justify-between flex-col"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 w-full">
          <CustomSelectForms
            name="placeIncorporation"
            label="Lugar de Constitucion"
            options={countriesData}
            control={control}
            variant="secondary"
            width="100%"
						isLoading={isFetchingCountriesData}
          />

          <CustomSelectForms
            name="typeDocument"
            label="Tipo de Documento"
            options={dataDocuments}
						isLoading={isFetchingDocumentTypes}
            control={control}
            variant="secondary"
            width="100%"
          />

          <CustomInput
            name="documentNumber"
            label="Nro. de Documento"
            control={control}
            variant="secondary"
            hasValidation
            width="100%"
            placeholder="Digite el Nro. de Documento"
            errorMessage={errors.documentNumber?.message}
          />

          <CustomInput
            name="socialReason"
            label="Denominación o Razón Social"
            control={control}
            variant="secondary"
            width="100%"
            placeholder="Digite la Denominación o Razón Social"
            errorMessage={errors.socialReason?.message}
          />

          <CustomSelectForms
            name="placeRegistration"
            label="Lugar de Inscripción"
            options={[]}
            control={control}
            variant="secondary"
            width="100%"
          />

          <CustomInput
            name="registrationNumber"
            label="Nro de Partida Registral"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el Nro de partida registral"
            errorMessage={errors.registrationNumber?.message}
          />

          <CustomDatePicker
            name="dateIncorporation"
            label="Fecha de Constitucion"
            control={control}
            width="100%"
            floatingLabelText={false}
            hasValidation
            errorMessage={errors.dateIncorporation?.message}
          />

          <CustomInput
            name="emailCoporative"
            label="Email corporativo"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el email corporativo"
            errorMessage={errors.emailCoporative?.message}
          />

          <CustomInput
            name="pageWeb"
            label="Pagina Web"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite la Pagina Web"
            errorMessage={errors.pageWeb?.message}
          />

          <CustomSelectForms
            name="countryDomicile"
            label="País del domicilio"
            options={[]}
            control={control}
            variant="secondary"
            width="100%"
          />
          <CustomSelectForms
            name="department"
            label="Departamento"
            options={[
              { value: "15", label: "Lima" },
              { value: "07", label: "Callao" },
              { value: "01", label: "Amazonas" },
            ]}
            control={control}
            variant="secondary"
            width="100%"
          />
          <CustomSelectForms
            name="province"
            label="Provincia"
            options={[
              { value: "1501", label: "Lima" },
              { value: "1507", label: "Huaura" },
            ]}
            control={control}
            variant="secondary"
            width="100%"
          />

          <CustomSelectForms
            name="district"
            label="Distrito"
            options={[
              { value: "150101", label: "Lima" },
              { value: "150102", label: "Ancón" },
            ]}
            control={control}
            variant="secondary"
            width="100%"
          />

          <CustomInput
            name="street"
            label="Calle/Av"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de telefono fijo"
            errorMessage={errors.phoneFixed?.message}
          />

          <CustomInput
            name="address"
            label="Dirección"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de telefono fijo"
            errorMessage={errors.phoneFixed?.message}
          />

          <CustomInput
            name="number"
            label="Número"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de telefono fijo"
            errorMessage={errors.phoneFixed?.message}
          />

          <CustomInput
            name="inside"
            label="Interior"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de telefono fijo"
            errorMessage={errors.phoneFixed?.message}
          />

          <CustomInput
            name="phoneFixed"
            label="Telefono fijo"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de telefono fijo"
            errorMessage={errors.phoneFixed?.message}
          />

          <CustomInput
            name="phoneMobile"
            label="Celular"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            placeholder="Digite el numero de celular"
            errorMessage={errors.phoneMobile?.message}
          />
        </div>
        <ButtonActions disabled={!isValid} />
      </form>
    </FormProvider>
  );
};
