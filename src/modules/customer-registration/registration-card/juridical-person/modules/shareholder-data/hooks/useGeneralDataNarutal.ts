import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useGetGenres } from "modules/customer-registration/hooks/customer-registration/useGetGenres";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useOccupations } from "modules/customer-registration/hooks/customer-registration/useOccupations";
import { useProfessions } from "modules/customer-registration/hooks/customer-registration/useProfessions";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { ShareholderDataNaturalSchema } from "../schema/shareholder-data-natural.schema";
import { useCallback, useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { useGetListLegalRelationships } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListLegalRelationships";
import { useGetListDocumentTypesPep } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypePep";
import { useProxyDataJuridicalStore } from "../../proxy-data-juridical/store/useProxyDataJuridicalStore";
import { mapProxyToShareholderNatural } from "../helpers/map-proxy-to-shareholder-natural.helper";
import { useCompanyOverride } from "modules/customer-registration/registration-card/juridical-person/modules/multi-company/context/CompanyOverrideContext";

export const useGeneralDataNarutal = () => {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<ShareholderDataNaturalSchema>();

  const {listLegalRelationships} = useGetListLegalRelationships()
  const proxyInitialValues = useProxyDataJuridicalStore(
    (state) => state.initialValues,
  );

  const countryWatch = watch("countryOfResidence");
  const companyWatch = watch("company");

  const {
    countriesData
  } = useLocationData({});

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const overrideCompany = useCompanyOverride();
  const companyStore = useCompanyStore((state) => state.company);
  const company = overrideCompany || companyStore;
  const { data: statusCivilData } = useGetStatusCivil();
  const { data: genresData } = useGetGenres();
  const { data: professionsData } = useProfessions();
  const { data: occupationsData } = useOccupations();
  const {documentTypesPep: dataDocumentTypes} = useGetListDocumentTypesPep();

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");
  const watchSecuentialCode = watch("secuentialCode");

  const getReniecData = useCallback(async () => {
    const proxyRegistered = proxyInitialValues.find(
      (item) =>
        item.data?.documentNumber === watchDocNumber &&
        item.data?.documentType === watchDocType,
    );

    if (proxyRegistered?.data) {
      const mappedData = mapProxyToShareholderNatural(proxyRegistered.data);

      Object.entries(mappedData).forEach(([field, value]) => {
        setValue(field as keyof ShareholderDataNaturalSchema, value, {
          shouldValidate: true,
        });
      });

      return;
    }

    if (watchDocNumber.length === 8 && watchDocType === "1") {
      const data = await onDocumentReniec(watchDocNumber);
      setValue("paternalSurname", data.lastNameFather, {
        shouldValidate: true,
      });
      setValue("maternalSurname", data.lastNameMother, {
        shouldValidate: true,
      });
      setValue("names", data.givenNames, { shouldValidate: true });
      setValue("birthDate", data.birthDate, { shouldValidate: true });
      setValue("gender", data.gender.charAt(0), { shouldValidate: true });
      setValue("maritalStatus", data.maritalStatus.charAt(0), {
        shouldValidate: true,
      });
      setValue("countryOfBirth", "PE", { shouldValidate: true });
      setValue("nationality", "PE", { shouldValidate: true });
      setValue("countryOfResidence", "PE", { shouldValidate: true });
      setValue("address", data.address, { shouldValidate: true });
    }
  }, [onDocumentReniec, proxyInitialValues, setValue, watchDocNumber, watchDocType]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getReniecData();
  }, [getReniecData]);

  useEffect(() => {
    setValue("company", company, { shouldValidate: true });
  }, [setValue, company]);

  return {
    countriesData,
    control,
    errors,
    isFetchingDocumentReniec,
    genresData,
    statusCivilData,
    countryWatch,
    professionsData,
    occupationsData,
    companyWatch,
    dataDocumentTypes,
    listLegalRelationships,
    watchDocType,
    watchSecuentialCode
  };
};
