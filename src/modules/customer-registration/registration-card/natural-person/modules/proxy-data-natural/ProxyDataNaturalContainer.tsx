"use client";

import { ButtonActions } from "modules/customer-registration/shared/ButtonActions";
import { HeaderProxyNaturalForm } from "./HeaderProxyNaturalForm";
import { ProxyDataNaturalForm } from "./ProxyDataNaturalForm";
import { useProxyDataNatural } from "./useProxyDataNatural";

export const ProxyDataNaturalContainer = () => {
  const {
    control,
    countriesData,
    dataDocuments,
    departmentsData,
    districtData,
    errors,
    handleSubmit,
    isFetchingDocumentReniec,
    provincesData,
    isValid,
    occupationsData,
    statusCivilData,
    watchDocType,
    dataTypesSignature,
    genresData,
    watchNationality,
  } = useProxyDataNatural();

  return (
    <form
      className="w-full flex flex-1 gap-8 items-center justify-between flex-col"
      onSubmit={handleSubmit}
    >
      <div className="w-full flex flex-col gap-8">
        <HeaderProxyNaturalForm
          nationality={watchNationality}
          control={control}
          errors={errors}
          documentTypes={dataDocuments}
          countries={countriesData}
          departments={departmentsData}
          districts={districtData}
          maritalStatus={statusCivilData}
          occupations={occupationsData}
          provinces={provincesData}
          watchDocType={watchDocType}
          genresData={genresData}
          isLoadingReniec={isFetchingDocumentReniec}
        />

        <ProxyDataNaturalForm
          control={control}
          countries={countriesData}
          firmType={dataTypesSignature}
          errors={errors}
        />
      </div>
      <ButtonActions disabled={isValid} />
    </form>
  );
};
