import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useCallback, useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { ProxyDataForm } from "../schemas/proxy.schema";
import { useGetGenres } from "modules/customer-registration/hooks/customer-registration/useGetGenres";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useProfessions } from "modules/customer-registration/hooks/customer-registration/useProfessions";
import { useOccupations } from "modules/customer-registration/hooks/customer-registration/useOccupations";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useGetListDocumentTypesPep } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypePep";

export const useProxyDataForm = () => {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<ProxyDataForm>();

  const departmentWatch = watch("department");
  const provinceWatch = watch("province");
  const districtWatch = watch("district");
  const countryWatch = watch("countryOfResidence");
  const companyWatch = watch("company");
  const nationalitySecondWatch = watch("nationalitySecond");
  const secuentialCodeWatch = watch("secuentialCode");
  const documentTypeWatch = watch("documentType");
  const documentNumberSecondNationality = watch("documentNumberSecondNationality");
  

  const {
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    isFetchingDepartments,
    isFetchingDistrict,
    isFetchingProvinces,
    setInitialUbigeoValues
  } = useLocationData({
    departmentId: departmentWatch,
    provinceId: provinceWatch,
    districtId: districtWatch,
    countryId: countryWatch,
    setValue: setValue,
  });

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const company = useCompanyStore((state) => state.company);
  const { data: statusCivilData } = useGetStatusCivil();
  const { data: genresData } = useGetGenres();
  const { data: professionsData } = useProfessions();
  const { data: occupationsData } = useOccupations();
  const {documentTypesPep: dataDocumentTypes} = useGetListDocumentTypesPep()

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");

  const getReniecData = useCallback(async () => {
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
      setValue("countryOfBirth", data.country, { shouldValidate: true });
      setValue("nationality", data.country, { shouldValidate: true });
    
      setValue("countryOfResidence", data.country, { shouldValidate: true });
      setValue("department", data.department, { shouldValidate: true });
      setValue("province", data.province, { shouldValidate: true });
      setValue("district", data.district, { shouldValidate: true });
      setValue("address", data.address, { shouldValidate: true });
      setInitialUbigeoValues(data.department, data.province, data.district);
    }
  }, [setValue, watchDocNumber]);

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
    departmentsData,
    districtData,
    provincesData,
    control,
    errors,
    isFetchingDocumentReniec,
    genresData,
    statusCivilData,
    departmentWatch,
    provinceWatch,
    isFetchingDepartments,
    isFetchingDistrict,
    isFetchingProvinces,
    countryWatch,
    professionsData,
    occupationsData,
    companyWatch,
    dataDocumentTypes,
    nationalitySecondWatch,
    secuentialCodeWatch,
    documentTypeWatch,
    documentNumberSecondNationality
  };
};
