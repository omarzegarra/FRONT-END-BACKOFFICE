import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  FormAdditionalDataSchema,
  formAdditionalDataSchema,
} from "../schema/form-aditonal-data.schema";
import { TypeBeneficiaryOptions } from "../schema/beneficiary-data.schema";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAditionalDataPersonStore } from "../store/useAditionalDataPersonStore";
import { useGetGenres } from "modules/customer-registration/hooks/customer-registration/useGetGenres";
import { useGetStatusCivil } from "modules/customer-registration/hooks/customer-registration/useGetStatusCivil";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { CompanyType, CountryCode, DocType } from "@global/constants/enums";
import { useLocationData } from "modules/customer-registration/hooks/customer-registration/useLocationData";
import { useSteps } from "modules/customer-registration/hooks/useSteps";
import { useDocumentTypes } from "modules/customer-registration/hooks/customer-registration/useDocumentTypes";
import { useMutation } from "@tanstack/react-query";
import { formatAditionalDataAdapter } from "../adapter/aditional-data.adapter";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useGeneralDataPersonStore } from "../store/useGeneralDataPersonStore";
import { registerAditionalData } from "modules/customer-registration/services/natural-person.service";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useInitialFormReset } from "../../../hooks/useInitialFormReset";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetTypesRelationships } from "modules/customer-registration/hooks/customer-registration/useGetTypesRelationships";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { useRef } from "react";
import { useDocumentType } from "@global/hooks/useDocumentType";
import { useRegisterVinculation } from "../../../hooks/useRegisterVinculation";
import { useVinculationData } from "../../../hooks/useVinculationData";
import { useGeneralData } from "./useGeneralData";
import { useGetVinculationPj } from "modules/customer-registration/hooks/customer-registration/useGetVinculationPj";

export const useAditionalData = () => {
  const [loadingReniecFamiliarVinculation, setLoadingReniecFamiliarVinculation] = useState<
      Record<number, boolean>
    >({});
    const [loadingSunatJuridicalVinculation, setLoadingSunatJuridicalVinculation] = useState<
      Record<number, boolean>
    >({});
  const [loadingReniecSpouse, setLoadingReniecSpouse] = useState(false);
  const [loadingReniecBeneficiary, setLoadingReniecBeneficiary] = useState<
    Record<number, boolean>
  >({});

  const {countryId} = useGeneralData();

  const initialValues = useAditionalDataPersonStore(
    (state) => state.initialValues
  );

  const dataPerson = useGeneralDataPersonStore((state) => state.initialValues);
  const isCompleted = useAditionalDataPersonStore((state) => state.isCompleted);
  const setInitialValues = useAditionalDataPersonStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useAditionalDataPersonStore(
    (state) => state.setIsCompleted
  );
  const company = useCompanyStore((state) => state.company);
  const customerCode = useClientRegisterStore((state) => state.clientCode);
  const customer = useGeneralDataPersonStore((state) => state.initialValues);
  const actionCard = useActionCardStore(state => state.actionCard);

  const userName = useAuthStore((state) => state.user);

  const setLoader = useLoaderStore((state) => state.setLoader);

  const { nextStep } = useSteps();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    setValue,
    reset,
    getValues
  } = useForm<FormAdditionalDataSchema>({
    defaultValues: initialValues,
    resolver: yupResolver(formAdditionalDataSchema),
    context: {
      company,
      dataPerson
    },
    mode: "all",
    shouldUnregister: true,
  });

  // console.log("values", watch())
  // console.log("errors", errors)
  const watchMaritalStatus = useWatch({
    control,
    name: "maritalStatus",
  });
  const watchBeneficiary = useWatch({
    control,
    name: "beneficiary",
  });
  const watchBeneficiaryArray = useWatch({
    control,
    name: "arrayBeneficiary",
  });
  const watchTinIndicator = useWatch({
    control,
    name: "tinIndicator",
  });
  const watchTinNumber = useWatch({
    control,
    name: "tinNumber",
  });
  const watchisPEPSpouse = useWatch({
    control: control,
    name: "isPEP",
  });
  const watchTypeLinkageSpouse = useWatch({
    control: control,
    name: "typeLinkage",
  });



  // const watchDocType = useWatch({
  //   control: control,
  //   name: "documentTypePEP",
  // });
  // const watchDocNumber = useWatch({
  //   control: control,
  //   name: "documentNumberPEP",
  // });
  // const watchRuc = useWatch({
  //   control: control,
  //   name: "rucPEP",
  // });

  const isFirstRender = useRef(true);
  const isFirstRenderRuc = useRef(true);

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { dataTypesRelationships } = useGetTypesRelationships();
  const { dataTypesVinculationPj } = useGetVinculationPj();
  const { dataDocuments :dataDocumentsFilter } = useDocumentType("6");
  const { isPendingDataSunatByRuc, onDataSunatByRuc } = useDataSunatByRuc();

  // const getReniecDataPEP = useCallback(async () => {
  //   console.log("getReniecDataPEP1");
  //   console.log(isFetchingDocumentReniec);
  //   if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
  //      console.log("getReniecDataPEP2");
  //   console.log(isFetchingDocumentReniec);
  //   const data = await onDocumentReniec(watchDocNumber);
  //     console.log("getReniecDataPEP3");
  //   console.log(isFetchingDocumentReniec);
  //   setValue("firstNamePEP", data.givenNames, { shouldValidate: true });
  //   setValue("maternalLastNamePEP", data.lastNameMother, { shouldValidate: true });
  //   setValue("paternalLastNamePEP", data.lastNameFather, { shouldValidate: true });
  // }, [watchDocType, watchDocNumber, onDocumentReniec, setValue]);

  const { registerMutation, isPendingRegister } =
    useRegisterVinculation(setIsCompleted);

  const { onVinculation } = useVinculationData({
    setCompleted: setIsCompleted,
  });

  const getReniecDataVinculation = useCallback(
    async (watchDocType: string, watchDocNumber: string, index: number) => {
      if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
      setLoadingReniecFamiliarVinculation({
        ...loadingReniecFamiliarVinculation,
        [index]: true,
      });

      const data = await onDocumentReniec(watchDocNumber);
      setValue(`arrayLinkageFamily.${index}.firstName`, data.givenNames, {
        shouldValidate: true,
      });
      setValue(
        `arrayLinkageFamily.${index}.maternalLastName`,
        data.lastNameMother,
        { shouldValidate: true }
      );
      setValue(
        `arrayLinkageFamily.${index}.paternalLastName`,
        data.lastNameFather,
        { shouldValidate: true }
      );

      setLoadingReniecFamiliarVinculation({
        ...loadingReniecFamiliarVinculation,
        [index]: false,
      });
    },
    [onDocumentReniec, setValue, loadingReniecFamiliarVinculation]
  );


  const getSunatDataVinculation = useCallback(
    async (watchDocNumber: string, index: number) => {
      if (watchDocNumber.length !== 11) return;
      setLoadingSunatJuridicalVinculation({
        ...loadingSunatJuridicalVinculation,
        [index]: true,
      });

      const data = await onDataSunatByRuc(watchDocNumber);
      setValue(`arrayLinkageJuridical.${index}.businessName`, data.socialReason, {
        shouldValidate: true,
      });

      setLoadingSunatJuridicalVinculation({
        ...loadingSunatJuridicalVinculation,
        [index]: false,
      });
    },
    [onDataSunatByRuc, setValue, loadingSunatJuridicalVinculation]
  );


  // useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }
  //   getReniecDataPEP();
  // }, [getReniecDataPEP]);

  
  // useEffect(() => {
  //   if (isFirstRenderRuc.current) {
  //     isFirstRenderRuc.current = false;
  //     return;
  //   }

  //   const getReniecIsPep = async () => {
  //     if (watchRuc && watchRuc.length === 11) {
  //       const data = await onDataSunatByRuc(watchRuc);
  //       setValue("businessNamePEP", data.socialReason, { shouldValidate: true });
  //     }
  //   };
  //   getReniecIsPep();
  // }, [watchRuc]);

  
    // useEffect(() => {
    //   if (watchisPEPSpouse === "0") {
    //     setValue("typeLinkageSpouse", "", { shouldValidate: true });
    //     setValue("documentTypePEP", "", { shouldValidate: true });
    //     setValue("documentNumberPEP", "", { shouldValidate: true });
    //     setValue("firstNamePEP", "", { shouldValidate: true });
    //     setValue("paternalLastNamePEP", "", { shouldValidate: true });
    //     setValue("maternalLastNamePEP", "", { shouldValidate: true });
    //     setValue("relationshipTypePEP", "", { shouldValidate: true });
    //     setValue("rucPEP", "", { shouldValidate: true });
    //     setValue("businessNamePEP", "", { shouldValidate: true });
    //     setValue("participationPercentagePEP", "", { shouldValidate: true });
    //   }
    // }, [watchisPEPSpouse]);
  
    // useEffect(() => {
    //   if (watchMaritalStatus !== "C") {
    //     setValue("docTypeSpouse", "", { shouldValidate: true });
    //     setValue("docNumberSpouse", "", { shouldValidate: true });
    //     setValue("firstNameSpouse", "", { shouldValidate: true });
    //     setValue("paternalSurnameSpouse", "", { shouldValidate: true });
    //     setValue("maternalSurnameSpouse", "", { shouldValidate: true });
    //     setValue("firstNameSpouse", "", { shouldValidate: true });
    //     setValue("nationalitySpouse", "", { shouldValidate: true });
    //     setValue("birthDateSpouse", "", { shouldValidate: true });
    //     setValue("genderSpouse", "", { shouldValidate: true });

    //     setValue("isPEPSpouse", "0", { shouldValidate: true });
    //     setValue("typeLinkageSpouse", "", { shouldValidate: true });
    //     setValue("documentTypePEP", "", { shouldValidate: true });
    //     setValue("documentNumberPEP", "", { shouldValidate: true });
    //     setValue("firstNamePEP", "", { shouldValidate: true });
    //     setValue("paternalLastNamePEP", "", { shouldValidate: true });
    //     setValue("maternalLastNamePEP", "", { shouldValidate: true });
    //     setValue("relationshipTypePEP", "", { shouldValidate: true });
    //     setValue("rucPEP", "", { shouldValidate: true });
    //     setValue("businessNamePEP", "", { shouldValidate: true });
    //     setValue("participationPercentagePEP", "", { shouldValidate: true });
    //   }
    // }, [watchMaritalStatus]);


  //   useEffect(() => {
  //   // Solo limpiar si no tiene datos iniciales
  //   const isInitialLoadManual = initialValues.arrayLinkageFamily?.length === 0 &&
  //                               initialValues.arrayLinkageJuridical?.length === 0;

  //   if (!isInitialLoadManual) return;

  //   // Sólo limpiar si realmente es necesario
  //   if (watchisPEPSpouse !== "1") {
  //     setValue("arrayLinkageFamily", []);
  //     setValue("arrayLinkageJuridical", []);
  //   }
  // }, [watchisPEPSpouse]);

  // useEffect(() => {
  //   if (watchisPEPSpouse !== "1") {
  //     setValue("typeLinkage", "", { shouldValidate: false });

  //     setValue("arrayLinkageFamily", [], { shouldValidate: false });
  //     setValue("arrayLinkageJuridical", [], { shouldValidate: false });
  //   }
  // }, [watchisPEPSpouse, setValue]);

  // useEffect(() => {
  //   if (!initialValues) return;

  //   if (watchTypeLinkageSpouse === "") {
  //     setValue("arrayLinkageFamily", []);
  //     setValue("arrayLinkageJuridical", []);
  //   } else if (watchTypeLinkageSpouse === "1") {
  //     // solo limpiar si no existen datos previos
  //     if (initialValues.arrayLinkageJuridical.length === 0) {
  //       setValue("arrayLinkageJuridical", []);
  //     }
  //   } else if (watchTypeLinkageSpouse === "2") {
  //     if (initialValues.arrayLinkageFamily.length === 0) {
  //       setValue("arrayLinkageFamily", []);
  //     }
  //   }
  // }, [watchTypeLinkageSpouse]);

  const isValidTin = useMemo(() => {
    if (
      countryId !== CountryCode.PERU &&
      company === CompanyType.SAF
    ) {
      if (!watchTinIndicator && !watchTinNumber) return false;
    }
    return true;
  }, [watchTinIndicator, watchTinNumber, countryId]);

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  const { data: genresData = [], isFetching: isFetchingGenres } =
    useGetGenres();
  const { data: statusCivilData = [], isFetching: isFetchingStatusCivil } =
    useGetStatusCivil();
  const { countriesData, isFetchingCountriesData } = useLocationData({});
  const { dataDocumentTypes: dataDocuments } = useDocumentTypes();

  const getReniecData = useCallback(
    async (watchDocType: string, watchDocNumber: string, index: number) => {
      if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
      setLoadingReniecBeneficiary({
        ...loadingReniecBeneficiary,
        [index]: true,
      });

      const data = await onDocumentReniec(watchDocNumber);
      setValue(`arrayBeneficiary.${index}.firstName`, data.givenNames, {
        shouldValidate: true,
      });
      setValue(
        `arrayBeneficiary.${index}.maternalSurname`,
        data.lastNameMother,
        { shouldValidate: true }
      );
      setValue(
        `arrayBeneficiary.${index}.paternalSurname`,
        data.lastNameFather,
        { shouldValidate: true }
      );

      setLoadingReniecBeneficiary({
        ...loadingReniecBeneficiary,
        [index]: false,
      });
    },
    [onDocumentReniec, setValue, loadingReniecBeneficiary]
  );

  const getReniecDataSpouse = useCallback(
    async (watchDocType: string, watchDocNumber: string) => {
      if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
      setLoadingReniecSpouse(true);
      await onDocumentReniec(watchDocNumber).then((data) => {
        setValue("firstNameSpouse", data.givenNames, {
          shouldValidate: true,
        });
        setValue("maternalSurnameSpouse", data.lastNameMother, {
          shouldValidate: true,
        });
        setValue("paternalSurnameSpouse", data.lastNameFather, {
          shouldValidate: true,
        });
        setValue("genderSpouse", data.gender.charAt(0), {
          shouldValidate: true,
        });
        setValue("birthDateSpouse", data.birthDate, {
          shouldValidate: true,
        });
        setValue("nationalitySpouse", data.sunatUbigeo ? "PE" : "", {
          shouldValidate: true,
        });
        setValue("residenceCountrySpouse", data.sunatUbigeo ? "PE" : "", {
          shouldValidate: true,
        });
        setValue("countryBornSpouse", data.sunatUbigeo ? "PE" : "", {
          shouldValidate: true,
        });
      });
      setLoadingReniecSpouse(false);
    },
    [onDocumentReniec, setValue]
  );

  const { mutateAsync } = useMutation({
    mutationKey: ["aditional-data"],
    mutationFn: async (data: FormAdditionalDataSchema) => {
      setLoader(true);
      const body = formatAditionalDataAdapter({
        data,
        company,
        customerCode,
        customer,
        actionCard,
        userName
      });

      setInitialValues(data);
      return await registerAditionalData(body);
    },
    onSuccess: () => {
      setIsCompleted(true);
      nextStep();
    },
    onError: (error) => {
      toast.error(error.message);
    },
    onSettled: () => {
      setLoader(false);
    },
  });

  // useEffect(() => {
  //   if (
  //     watchBeneficiary === "P" &&
  //     watchBeneficiaryArray[0]?.docNumber === ""
  //   ) {
  //     setValue("arrayBeneficiary", [], {
  //       shouldValidate: true,
  //     });
  //   }

  //   if (watchBeneficiary === "T" && watchBeneficiaryArray.length === 0) {
  //     setValue(
  //       "arrayBeneficiary",
  //       [
  //         {
  //           docNumber: "",
  //           docType: "",
  //           firstName: "",
  //           maternalSurname: "",
  //           paternalSurname: "",
  //         },
  //       ],
  //       {
  //         shouldValidate: true,
  //       }
  //     );
  //   }
  // }, [watchBeneficiary]);

  useEffect(() => {
    if (!watchTinIndicator) {
      setValue("tinDescription", "", {
        shouldValidate: true,
      });
    }
  }, [watchTinIndicator]);

  const onSubmit = (data: FormAdditionalDataSchema) => {
    if (watchBeneficiary === "P") {
      setValue("arrayBeneficiary", [], {
        shouldValidate: true,
      });
    } else if (watchBeneficiary === "T" && watchBeneficiaryArray.length === 0) {
      setValue(
        "arrayBeneficiary",
        [
          {
            docNumber: "",
            docType: "",
            firstName: "",
            maternalSurname: "",
            paternalSurname: "",
          },
        ],
        {
          shouldValidate: true,
        }
      );
    }

    mutateAsync(data);
  };

  return {
    control,
    handleSubmit,
    errors,
    isValid,
    onSubmit,
    watchMaritalStatus,
    watchBeneficiary,
    watchBeneficiaryArray,
    watch,
    genresData,
    isFetchingGenres,
    statusCivilData,
    isFetchingStatusCivil,
    countriesData,
    isFetchingCountries: isFetchingCountriesData,
    dataDocuments,
    getReniecData,
    isFetchingDocumentReniec,
    getReniecDataSpouse,
    loadingReniecSpouse,
    loadingReniecBeneficiary,
    watchTinIndicator,
    watchTinNumber,
    isValidTin,
    company,
    dataDocumentsFilter,
    watchisPEPSpouse,
    watchTypeLinkageSpouse,
    dataTypesRelationships,
    isPendingDataSunatByRuc,
    setValueAdditional: setValue,
    getValuesAdditional: getValues,
    loadingReniecFamiliarVinculation,
    getReniecDataVinculation,
    loadingSunatJuridicalVinculation,
    getSunatDataVinculation,
    dataTypesVinculationPj
  };
};
