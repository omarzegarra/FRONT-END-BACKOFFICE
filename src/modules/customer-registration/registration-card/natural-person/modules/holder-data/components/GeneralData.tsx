"use client";

import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { useGeneralData } from "../hooks/useGeneralData";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomMultipleSelect } from "@ui/Atoms/CustomMultipleSelect/CustomMultipleSelect";
import { CustomDatePicker } from "@ui/Atoms/CustomDatePicker/CustomDatePicker";
import { DocType } from "@global/constants/enums";

export const GeneralData = () => {
  const {
    control,
    errors,
    handleSubmit,
    onSubmit,
    isValid,
    watchDocType,
    dataDocumentTypes,
    isFetchingDocument,
    quantityPooledCustomer,
    dataCountries,
    dataDepartments,
    dataDistricts,
    dataProvinces,
    isFetchingCountriesData,
    isFetchingDepartments,
    isFetchingProvinces,
    isFetchingDistrict,
    countryId,
    actionCard
  } = useGeneralData();

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 gap-y-4 lg:grid-cols-3 lg:gap-y-5 lg:gap-x-9">
          <CustomSelectForms
            control={control}
            name="docType"
            label="Tipo de Documento"
            options={dataDocumentTypes}
            variant="secondary"
            width="100%"
            disabled={
              (+quantityPooledCustomer > 0 && !isNaN(+quantityPooledCustomer)) ||
              (actionCard === "update" && +quantityPooledCustomer <= 0)
            }
          />
          <CustomInput
            control={control}
            name="docNumber"
            label="Número de Documento"
            variant="secondary"
            width="100%"
            errorMessage={errors.docNumber?.message}
            hasValidation
            documentParent={watchDocType}
            disabled={
              !watchDocType ||
              (+quantityPooledCustomer > 0 && !isNaN(+quantityPooledCustomer)) ||
              (actionCard === "update" && +quantityPooledCustomer <= 0)
            }
          />
          {/* {
            watchDocType === DocType.CE && (
              <CustomDatePicker
                control={control}
                name="birthDate"
                label="Fecha de Nacimiento"
                width="100%"
                floatingLabelText={false}
                hasValidation
                errorMessage={errors?.birthDate?.message}
              />
            )
          } */}
          <CustomInput
            control={control}
            name="firstName"
            label="Nombres Completos"
            variant="secondary"
            width="100%"
            isLoading={isFetchingDocument}
            errorMessage={errors.firstName?.message}
            hasValidation
            isUpperCase
          />
          {watchDocType !== "6" && (
            <>
              <CustomInput
                control={control}
                name="paternalSurname"
                label="Apellido Paterno"
                variant="secondary"
                width="100%"
                isLoading={isFetchingDocument}
                errorMessage={errors.paternalSurname?.message}
                hasValidation
                isUpperCase
              />
              <CustomInput
                control={control}
                name="maternalSurname"
                label="Apellido Materno"
                variant="secondary"
                width="100%"
                isLoading={isFetchingDocument}
                errorMessage={errors.maternalSurname?.message}
                hasValidation
                isUpperCase
              />
            </>
          )}
          <CustomInput
            control={control}
            name="rucNumber"
            label="Nro de RUC (No obligatorio)"
            variant="secondary"
            width="100%"
            errorMessage={errors.rucNumber?.message}
            hasValidation
          />
          <CustomMultipleSelect
            name="country"
            label="País de Residencia"
            items={dataCountries}
            control={control}
            isMultiSelect={false}
            height="h-[50px]"
            placeholder="--Seleccione--"
            isLoading={isFetchingDocument || isFetchingCountriesData}
          />
          {(countryId === "PE" || !countryId) && (
            <>
              <CustomMultipleSelect
                name="department"
                label="Departamento"
                items={dataDepartments}
                control={control}
                isMultiSelect={false}
                height="h-[50px]"
                placeholder="--Seleccione--"
                isLoading={isFetchingDocument || isFetchingDepartments}
              />

              <CustomMultipleSelect
                name="province"
                label="Provincia"
                items={dataProvinces}
                control={control}
                isMultiSelect={false}
                height="h-[50px]"
                placeholder="--Seleccione--"
                isLoading={isFetchingDocument || isFetchingProvinces}
              />
              <CustomMultipleSelect
                name="district"
                label="Distrito"
                items={dataDistricts}
                control={control}
                isMultiSelect={false}
                height="h-[50px]"
                placeholder="--Seleccione--"
                isLoading={isFetchingDocument || isFetchingDistrict}
              />
            </>
          )}
          <CustomInput
            name="direction"
            label="Dirección"
            control={control}
            variant="secondary"
            width="100%"
            hasValidation
            isUpperCase
            placeholder="Digite la dirección"
            errorMessage={errors.direction?.message}
            isLoading={isFetchingDocument}
          />
        </div>
        {/* <IdentityDocumentForm
					setValue={setValue}
					errors={errors}
					frontValue={watchFront}
					backValue={watchBack}
					setBackFile={setBackFile}
					setFrontFile={setFrontFile}
				/> */}
        <ButtonActions
          containerClassName="mt-[60px]"
          disabled={!isValid}
          type="submit"
        />
      </form>
    </>
  );
};
