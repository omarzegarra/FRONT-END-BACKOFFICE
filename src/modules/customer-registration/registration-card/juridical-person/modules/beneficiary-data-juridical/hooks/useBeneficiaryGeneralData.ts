import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useGetBeneficiaryType } from "modules/customer-registration/hooks/customer-registration/useGetBeneficiaryType";
import { BeneficiaryDataForm } from "../schemas/beneficiary-data.schema";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { CompanyType } from "@global/constants/enums";
import { useGetListLegalRelationships } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListLegalRelationships";
import { useGetMaritalRegime } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetMaritalRegime";
import { useModal } from "@global/hooks/useModal";
import { useGetListDocumentTypesPep } from "modules/customer-registration/registration-card/juridical-person/hooks/useGetListDocumentTypePep";
import { useCompanyOverride } from "modules/customer-registration/registration-card/juridical-person/modules/multi-company/context/CompanyOverrideContext";
import { useProxyDataJuridicalStore } from "../../proxy-data-juridical/store/useProxyDataJuridicalStore";
import { useShareholderData } from "../../shareholder-data/store/useShareholderData";
import { mapRegisteredToBeneficiary } from "../helpers/map-registered-to-beneficiary.helper";

export const useBeneficiaryGeneralData = () => {
  const {
    control,
    formState: { errors },
    watch,
    setValue,
    getValues,
  } = useFormContext<BeneficiaryDataForm>();

  const [loaderReniecData, setLoaderReniecData] = useState(false);
  const [loaderReniecDataSpouse, setLoaderReniecDataSpouse] = useState(false);

  const { onDocumentReniec } = useDocumentReniec();
  const { data: dataBeneficiaryType } = useGetBeneficiaryType();
  const { documentTypesPep: dataDocumentTypes } = useGetListDocumentTypesPep();
  const { listLegalRelationships } = useGetListLegalRelationships();
  const { listMaritalRegime } = useGetMaritalRegime();
  const { data: statusCivilData } = useGetStatusCivil();
  const { countriesData } = useLocationData({});

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("documentType");

  const companyWatch = watch("company");
  const secuentialCodeWatch = watch("secuentialCode");
  const maritalStatusWatch = watch("maritalStatus");

  const watchDocNumberSpouse = watch("documentNumberSpouse");
  const watchDocTypeSpouse = watch("documentTypeSpouse");

  const overrideCompany = useCompanyOverride();
  const companyStore = useCompanyStore((state) => state.company);
  const company = overrideCompany || companyStore;

  const proxyInitialValues = useProxyDataJuridicalStore(
    (state) => state.initialValues,
  );
  const shareholderInitialValuesNatural = useShareholderData(
    (state) => state.initialValuesNatural,
  );

  const findRegisteredPerson = useCallback(
    (documentNumber: string, documentType: string) => {
      const proxy = proxyInitialValues.find(
        (item) =>
          item.data?.documentNumber === documentNumber &&
          item.data?.documentType === documentType,
      )?.data;

      const shareholder = shareholderInitialValuesNatural.find(
        (item) =>
          item.data?.documentNumber === documentNumber &&
          item.data?.documentType === documentType,
      )?.data;

      if (!proxy && !shareholder) return null;
      return { proxy, shareholder };
    },
    [proxyInitialValues, shareholderInitialValuesNatural],
  );

  const getReniecData = useCallback(async () => {
    const registered = findRegisteredPerson(watchDocNumber, watchDocType);
    if (registered) {
      const mappedData = mapRegisteredToBeneficiary(registered);
      Object.entries(mappedData).forEach(([field, value]) => {
        if (value === undefined) return;
        setValue(field as keyof BeneficiaryDataForm, value as never, {
          shouldValidate: true,
        });
      });
      return;
    }

    if (watchDocNumber.length === 8 && watchDocType === "1") {
      setLoaderReniecData(true);
      const data = await onDocumentReniec(watchDocNumber);
      setValue("paternalSurname", data.lastNameFather, {
        shouldValidate: true,
      });
      setValue("maternalSurname", data.lastNameMother, {
        shouldValidate: true,
      });
      setValue("names", data.givenNames, { shouldValidate: true });
      setValue("birthDate", data.birthDate, { shouldValidate: true });

      if (company === CompanyType.SAF) {
        setValue("maritalStatus", data.maritalStatus, { shouldValidate: true });
        setValue("nationality", data.country, { shouldValidate: true });
        setValue("address", data.address, { shouldValidate: true });
      }

      if (company !== CompanyType.SAB) {
        setValue("countryOfResidence", data.country, { shouldValidate: true });
      }
      setLoaderReniecData(false);
    }
  }, [setValue, watchDocNumber, watchDocType, findRegisteredPerson]);

  const getReniecDataSpouse = useCallback(async () => {
    if (watchDocNumberSpouse.length === 8 && watchDocTypeSpouse === "1") {
      setLoaderReniecDataSpouse(true);
      const data = await onDocumentReniec(watchDocNumberSpouse);
      setValue("paternalSurnameSpouse", data.lastNameFather, {
        shouldValidate: true,
      });
      setValue("maternalSurnameSpouse", data.lastNameMother, {
        shouldValidate: true,
      });
      setValue("namesSpouse", data.givenNames, { shouldValidate: true });
      setValue("birthDateSpouse", data.birthDate, { shouldValidate: true });
      setLoaderReniecDataSpouse(false);
    }
  }, [setValue, watchDocNumberSpouse]);

  // Autocompletado de "solo vacíos" al montar: para un beneficiario ya
  // registrado (p. ej. en SAB) que ahora se registra en una empresa que pide
  // más datos (SAF), si el documento es DNI y hay campos vacíos, consulta
  // RENIEC y rellena únicamente los campos vacíos sin sobrescribir lo existente.
  const didAutofill = useRef(false);
  useEffect(() => {
    if (didAutofill.current) return;
    if (!(watchDocNumber?.length === 8 && watchDocType === "1")) return;

    const targetFields: (keyof BeneficiaryDataForm)[] = [
      "paternalSurname",
      "maternalSurname",
      "names",
      "birthDate",
    ];
    if (company !== CompanyType.SAB) targetFields.push("countryOfResidence");
    if (company === CompanyType.SAF)
      targetFields.push("nationality", "address", "maritalStatus");

    const hasEmpty = targetFields.some((field) => !getValues(field));
    if (!hasEmpty) return;

    didAutofill.current = true;

    const setIfEmpty = (field: keyof BeneficiaryDataForm, value: string) => {
      if (!getValues(field) && value) {
        setValue(field, value, { shouldValidate: true });
      }
    };

    (async () => {
      setLoaderReniecData(true);
      const data = await onDocumentReniec(watchDocNumber);
      setIfEmpty("paternalSurname", data.lastNameFather);
      setIfEmpty("maternalSurname", data.lastNameMother);
      setIfEmpty("names", data.givenNames);
      setIfEmpty("birthDate", data.birthDate);

      if (company === CompanyType.SAF) {
        setIfEmpty("maritalStatus", data.maritalStatus);
        setIfEmpty("nationality", data.country);
        setIfEmpty("address", data.address);
      }

      if (company !== CompanyType.SAB) {
        setIfEmpty("countryOfResidence", data.country);
      }
      setLoaderReniecData(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getReniecData();
  }, [getReniecData]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    getReniecDataSpouse();
  }, [getReniecDataSpouse]);

  useEffect(() => {
    setValue("company", company, { shouldValidate: true });
  }, [company]);

  return {
    control,
    errors,
    isFetchingDocumentReniec: loaderReniecData,
    isFetchingDocumentReniecSpouse: loaderReniecDataSpouse,
    dataDocumentTypes,
    secuentialCodeWatch,
    dataBeneficiaryType,
    companyWatch,
    countriesData,
    statusCivilData,
    maritalStatusWatch,
    listLegalRelationships,
    listMaritalRegime,
    watchDocTypeSpouse,
    watchDocType,
  };
};
