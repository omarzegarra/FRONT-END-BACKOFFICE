import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useWatch } from "react-hook-form";
import {
  ProxyDataNaturalSchema,
  proxyDataNaturalSchema,
} from "./schema/proxy-data-natura.schema";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useCallback, useEffect, useRef } from "react";
import { useDocumentType } from "@global/hooks/useDocumentType";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { DocType } from "@global/constants/enums";
import { useProxyDataNaturalStore } from "./store/useProxyDataNaturalStore";
import { useLinkageDataStore } from "../linkage-data/store/useLinkageDataStore";
import { useRegisterVinculation } from "../../hooks/useRegisterVinculation";
import { formatProxyDataNaturalAdapter } from "./adapter/format-proxy-data-natural.adapter";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { formatLinkageDataAdapter } from "../linkage-data/adapter/format-linkage-data.adapter";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useGetTypesSignature } from "modules/customer-registration/hooks/customer-registration/useGetTypesSignature";
import { useGetGenres } from "modules/customer-registration/hooks/customer-registration/useGetGenres";
import { useProfessions } from "modules/customer-registration/hooks/customer-registration/useProfessions";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useCoriliLinkageAccountStore } from "modules/customer-registration/registration-card/person-type/store/useCoriliLinkageAccount";
import { useInitialFormReset } from "../../hooks/useInitialFormReset";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useTypeAccountStore } from "modules/customer-registration/registration-card/person-type/store/useTypeAccountStore";

export const useProxyDataNatural = () => {
  const initialValues = useProxyDataNaturalStore(
    (state) => state.initialValues
  );
  const setProxyData = useProxyDataNaturalStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useProxyDataNaturalStore(
    (state) => state.setIsCompleted
  );
  const isCompleted = useProxyDataNaturalStore((state) => state.isCompleted);

  const linkageData = useLinkageDataStore((state) => state.initialValues);
  const hasRepresentation = useTypeAccountStore(
      (state) => state.initialValues.typeOption
    );
  const generalData = useGeneralDataPersonStore((state) => state.initialValues);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const vinculationCoril = useCoriliLinkageAccountStore(
    (state) => state.initialValues.vinculationCoril
  );
  const companyCode = useCompanyStore((state) => state.company);
  const mainCustomerPooled = usePercentageParticipationStore(
    (state) => state.initialValues.customer
  );
  const actionCard = useActionCardStore((state) => state.actionCard);

  const isFirstRender = useRef(true);

  const userName = useAuthStore((state) => state.user);

  const {
    control,
    formState: { isValid, errors },
    handleSubmit,
    watch,
    setValue,
    reset,
  } = useForm<ProxyDataNaturalSchema>({
    mode: "onChange",
    resolver: yupResolver(proxyDataNaturalSchema),
    defaultValues: initialValues,
  });

  const watchProvince = useWatch({
    control,
    name: "province",
  });
  const watchDocType = useWatch({
    control,
    name: "documentType",
  });
  const watchDepartment = useWatch({
    control,
    name: "department",
  });
  const watchDocNumber = useWatch({
    control,
    name: "documentNumber",
  });
  const watchDistrict = useWatch({
    control,
    name: "district",
  });
  const watchNationality = useWatch({
    control,
    name: "nationality",
  });

  const {
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    setInitialUbigeoValues,
  } = useLocationData({
    departmentId: watchDepartment,
    provinceId: watchProvince,
    districtId: watchDistrict,
    countryId: watchNationality,
    setValue,
  });

  const { registerAuthorizedMutation, isPendingRegisterAuthorizedData } =
    useRegisterVinculation(setIsCompleted);
  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { data: statusCivilData = [] } = useGetStatusCivil();
  const { data: occupationsData } = useProfessions();
  const { dataDocuments } = useDocumentType();
  const { dataTypesSignature } = useGetTypesSignature();
  const { data: genresData = [] } = useGetGenres();

  const getReniecData = useCallback(async () => {
    if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
    await onDocumentReniec(watchDocNumber).then((data) => {
      const country = data.sunatUbigeo ? "PE" : "";
      const department = data.sunatUbigeo.substring(0, 2);
      const province = data.sunatUbigeo.substring(0, 4);
      const district = data.sunatUbigeo;
      setValue("firstName", data.givenNames, { shouldValidate: true });
      setValue("maternalSurname", data.lastNameMother, {
        shouldValidate: true,
      });
      setValue("paternalSurname", data.lastNameFather, {
        shouldValidate: true,
      });
      setValue("birthDate", data.birthDate, { shouldValidate: true });
      setValue("nationality", country, { shouldValidate: true });
      setValue("birthCountry", country, { shouldValidate: true });
      setValue("department", department, {
        shouldValidate: true,
      });
      setValue("province", province, {
        shouldValidate: true,
      });
      setValue("district", district, { shouldValidate: true });
      setValue("address", data.address, { shouldValidate: true });
      setValue("maritalStatus", data.maritalStatus.charAt(0), {
        shouldValidate: true,
      });
      setValue("genre", data.gender.charAt(0), { shouldValidate: true });
      setInitialUbigeoValues(department, province, district, country);
    });
  }, [watchDocType, watchDocNumber, onDocumentReniec, setValue]);

  const onSubmit = async (data: ProxyDataNaturalSchema) => {
    const formatProxyData = formatProxyDataNaturalAdapter(data);
    const dataFormat = formatLinkageDataAdapter({
      generalData,
      linkageData,
      clientCode,
      vinculationCoril,
      company: companyCode,
      mainCustomerPooled,
      actionCard,
      userName : userName,
      hasRepresentation: hasRepresentation ?? "0"
    });

    await registerAuthorizedMutation({
      ...dataFormat,
      apoderado: formatProxyData,
    });

    setProxyData(data);
  };

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getReniecData();
  }, [getReniecData]);

  return {
    control,
    isValid: !isValid || isPendingRegisterAuthorizedData,
    errors,
    handleSubmit: handleSubmit(onSubmit),
    isFetchingDocumentReniec,
    watchDocType,
    countriesData,
    departmentsData,
    provincesData,
    districtData,
    statusCivilData,
    dataDocuments,
    occupationsData,
    dataTypesSignature,
    genresData,
    watchNationality,
  };
};
