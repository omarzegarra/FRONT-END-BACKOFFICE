import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useCallback, useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { ShareholderDataJuridicalSchema } from "../schema/shareholder-data-juridical.schema";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { useGetListDocumentTypesJuridical } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypesJuridical";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useCompanyOverride } from "modules/customer-registration/registration-card/juridical-person/modules/multi-company/context/CompanyOverrideContext";

export const useGeneralDataJuridical = () => {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<ShareholderDataJuridicalSchema>();

  const countryWatch = watch("countryOfResidence");
  const overrideCompany = useCompanyOverride();
  const companyStore = useCompanyStore((state) => state.company);
  const company = overrideCompany || companyStore;

  const { countriesData } = useLocationData({});
  const { onDataSunatByRuc, isPendingDataSunatByRuc } = useDataSunatByRuc();
  const {documentTypesJuridical: dataDocumentTypes} = useGetListDocumentTypesJuridical();

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");
  const watchSecuentialCode = watch("secuentialCode");

  const getSunatData = useCallback(async () => {
    if (watchDocNumber.length === 11 && watchDocType === "6") {
      const data = await onDataSunatByRuc(watchDocNumber);
      setValue("businessName", data.socialReason, {
        shouldValidate: true,
      });
      setValue("countryOfResidence", "PE", { shouldValidate: true });
      setValue("address", data.address, { shouldValidate: true });
    }
  }, [setValue, watchDocNumber]);

  useEffect(() => {
      setValue("company", company, { shouldValidate: true });
  }, [company]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getSunatData();
  }, [getSunatData]);

  return {
    countriesData,
    control,
    errors,
    isPendingDataSunatByRuc,
    countryWatch,
    dataDocumentTypes,
    watchDocType,
    watchSecuentialCode,
    company
  };
};
