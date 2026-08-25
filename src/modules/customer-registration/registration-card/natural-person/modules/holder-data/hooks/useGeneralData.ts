import { useForm } from "react-hook-form";
import {
  personalDataSchema,
  PersonalDataSchema,
} from "../schema/personal-data.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useGeneralDataPersonStore } from "../store/useGeneralDataPersonStore";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useCallback, useEffect, useRef } from "react";
import { DocType, NationalityCE } from "@global/constants/enums";
import { useAditionalDataPersonStore } from "../store/useAditionalDataPersonStore";
import { formatCEDataToAdditional, formatReniecDataToAdditional } from "../adapter/format-data.adapter";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useBasicData } from "../../../hooks/useBasicData";
import { useInitialFormReset } from "../../../hooks/useInitialFormReset";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useDocumentCE } from "@global/hooks/useDocumentCE";
import { useAditionalData } from './useAditionalData';

export const useGeneralData = () => {
  const initialValues = useGeneralDataPersonStore(
    (state) => state.initialValues
  );
  const setAdditionalData = useAditionalDataPersonStore(
    (state) => state.setInitialValues
  );
  const quantityPooledCustomer = usePercentageParticipationStore(
    (state) => state.initialValues.quantity
  );
  const isCompleted = useGeneralDataPersonStore((state) => state.isCompleted);
  const actionCard = useActionCardStore(state => state.actionCard);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
    reset,
  } = useForm<PersonalDataSchema>({
    defaultValues: initialValues,
    resolver: yupResolver(personalDataSchema),
    mode: "onChange",
  });

  const watchDocType = watch("docType");
  const watchDocNumber = watch("docNumber");
  const watchCountry = watch("country");
  const watchDepartment = watch("department");
  const watchProvince = watch("province");
  const watchDistrict = watch("district");
  const watchBirthDate = watch("birthDate");

  const {
    countriesData,
    departmentsData,
    districtData,
    provincesData,
    isFetchingCountriesData,
    isFetchingDepartments,
    isFetchingProvinces,
    isFetchingDistrict,
    setInitialUbigeoValues,
  } = useLocationData({
    countryId: watchCountry,
    departmentId: watchDepartment,
    provinceId: watchProvince,
    districtId: watchDistrict,
    setValue,
  });

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
    setInitialUbigeoValues,
  });

  const { dataDocumentTypes } = useDocumentTypes(["6"]);
  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { onDocumentCE, isFetchingDocumentCE} = useDocumentCE()

  const firstRender = useRef(true);

  const getReniecData = useCallback(async () => {
    if (!watchDocType && !watchDocNumber) return;
    if (watchDocType === DocType.DNI && watchDocNumber.length === 8) {
      await onDocumentReniec(watchDocNumber).then((res) => {
        const country = res.sunatUbigeo ? "PE" : "";
        const department = res.sunatUbigeo.substring(0, 2);
        const province = res.sunatUbigeo.substring(0, 4);
        const district = res.sunatUbigeo;

        setValue("firstName", res.givenNames, { shouldValidate: true });
        setValue("maternalSurname", res.lastNameMother, {
          shouldValidate: true,
        });
        setValue("paternalSurname", res.lastNameFather, {
          shouldValidate: true,
        });
        setValue("country", country, { shouldValidate: true });
        setValue("direction", res.address, { shouldValidate: true });
        setValue("department", department, {
          shouldValidate: true,
        });
        setValue("province", province, {
          shouldValidate: true,
        });
        setValue("district", district, { shouldValidate: true });
        setInitialUbigeoValues(department, province, district, country);
        const formatAdditionalReniec = formatReniecDataToAdditional(res);
        setAdditionalData(formatAdditionalReniec);
      });
    }
  }, [
    watchDocType,
    watchDocNumber,
    watchBirthDate,
    onDocumentReniec,
    setValue,
  ]);

  const { mutateAsync } = useBasicData();

  useEffect(() => {
    if (firstRender.current && isCompleted) {
      firstRender.current = false;
      return;
    }
    getReniecData();
  }, [getReniecData]);

  const onSubmit = async (data: PersonalDataSchema) => {
    mutateAsync(data);
  };

  return {
    control,
    handleSubmit,
    errors,
    onSubmit,
    isValid,
    watchDocType,
    dataDocumentTypes,
    isFetchingDocument: isFetchingDocumentReniec || isFetchingDocumentCE,
    quantityPooledCustomer,
    dataCountries: countriesData,
    dataDepartments: departmentsData,
    dataProvinces: provincesData,
    dataDistricts: districtData,
    isFetchingCountriesData,
    isFetchingDepartments,
    isFetchingProvinces,
    isFetchingDistrict,
    countryId: watchCountry,
    actionCard,
  };
};
