import { yupResolver } from "@hookform/resolvers/yup";
import {
  linkageDataSchema,
  LinkageDataSchema,
} from "./schema/linkage-data.schema";
import { useForm, useWatch } from "react-hook-form";
import { useDocumentType } from "@global/hooks/useDocumentType";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useCallback, useEffect, useRef, useState } from "react";
import { DocType } from "@global/constants/enums";
import { useLinkageDataStore } from "./store/useLinkageDataStore";
import { useGeneralDataPersonStore } from "../holder-data/store/useGeneralDataPersonStore";
import { formatLinkageDataAdapter } from "./adapter/format-linkage-data.adapter";
import { useRegisterVinculation } from "../../hooks/useRegisterVinculation";
import { useClientRegisterStore } from "modules/customer-registration/store/useClientRegisterStore";
import { useGetTypesRelationships } from "modules/customer-registration/hooks/customer-registration/useGetTypesRelationships";
import { useVinculationData } from "../../hooks/useVinculationData";
import { useCompanyStore } from "modules/customer-registration/registration-card/company-type/store/useCompanyStore";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { useCoriliLinkageAccountStore } from "modules/customer-registration/registration-card/person-type/store/useCoriliLinkageAccount";
import { useTypeAccountStore } from "modules/customer-registration/registration-card/person-type/store/useTypeAccountStore";
import { useInitialFormReset } from "../../hooks/useInitialFormReset";
import { usePercentageParticipationStore } from "modules/customer-registration/registration-card/percentege-participation/store/usePercentageParticipation";
import { useActionCardStore } from "modules/customer-registration/store/useActionCardStore";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useGetVinculationPj } from "modules/customer-registration/hooks/customer-registration/useGetVinculationPj";

export const useLinkageData = () => {
  const [loadingReniecFamiliarVinculation, setLoadingReniecFamiliarVinculation] = useState<
      Record<number, boolean>
    >({});
    const [loadingSunatJuridicalVinculation, setLoadingSunatJuridicalVinculation] = useState<
      Record<number, boolean>
    >({});
  const initialValues = useLinkageDataStore((state) => state.initialValues);
  const setInitialValues = useLinkageDataStore(
    (state) => state.setInitialValues
  );
  const setIsCompleted = useLinkageDataStore((state) => state.setIsCompleted);
  const isCompleted = useLinkageDataStore((state) => state.isCompleted);

  const isFirstRender = useRef(true);
  const isFirstRenderRuc = useRef(true);

  const generalData = useGeneralDataPersonStore((state) => state.initialValues);
  const clientCode = useClientRegisterStore((state) => state.clientCode);
  const vinculationCoril = useCoriliLinkageAccountStore(
    (state) => state.initialValues.vinculationCoril
  );
  const companyCode = useCompanyStore((state) => state.company);
  const typeAccount = useTypeAccountStore((state) => state.initialValues);
  const mainCustomerPooled = usePercentageParticipationStore(
    (state) => state.initialValues.customer
  );
  const actionCard = useActionCardStore((state) => state.actionCard);

  const {
    control,
    getValues,
    handleSubmit,
    formState: { isValid, errors },
    setValue,
    watch,
    reset,
  } = useForm<LinkageDataSchema>({
    mode: "all",
    defaultValues: initialValues,
    resolver: yupResolver(linkageDataSchema),
  });

  // const watchDocType = useWatch({
  //   control: control,
  //   name: "documentType",
  // });
  // const watchDocNumber = useWatch({
  //   control: control,
  //   name: "documentNumber",
  // });
  const watchisPEP = useWatch({
    control: control,
    name: "isPEP",
  });
  const watchTypeLinkage = useWatch({
    control: control,
    name: "typeLinkage",
  });
  const watchHasPublicFunctions = useWatch({
    control: control,
    name: "hasPublicFunctions",
  });

  useEffect(() => {
  if (watchisPEP !== "1") {
    setValue("typeLinkage", undefined, { shouldValidate: true });
    setValue("arrayLinkageFamily", [], { shouldValidate: true });
    setValue("arrayLinkageJuridical", [], { shouldValidate: true });
  }
  }, [watchisPEP]);
  // const watchRuc = useWatch({
  //   control: control,
  //   name: "ruc",
  // });

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { dataTypesRelationships } = useGetTypesRelationships();
  const { dataDocuments } = useDocumentType("6");
  const { isPendingDataSunatByRuc, onDataSunatByRuc } = useDataSunatByRuc();

  const {dataTypesVinculationPj} = useGetVinculationPj();

  const userName = useAuthStore((state) => state.user);
  

  // useEffect(() => {
  //   // Solo limpiar si no tiene datos iniciales
  //   const isInitialLoadManual = initialValues.arrayLinkageFamily?.length === 0 &&
  //                               initialValues.arrayLinkageJuridical?.length === 0;

  //   if (!isInitialLoadManual) return;

  //   // Sólo limpiar si realmente es necesario
  //   if (watchisPEP !== "1") {
  //     setValue("arrayLinkageFamily", []);
  //     setValue("arrayLinkageJuridical", []);
  //   }
  // }, [watchisPEP]);

  // useEffect(() => {
  //   if (!initialValues) return;

  //   if (watchTypeLinkage === "") {
  //     setValue("arrayLinkageFamily", []);
  //     setValue("arrayLinkageJuridical", []);
  //   } else if (watchTypeLinkage === "1") {
  //     // solo limpiar si no existen datos previos
  //     if (initialValues.arrayLinkageJuridical.length === 0) {
  //       setValue("arrayLinkageJuridical", []);
  //     }
  //   } else if (watchTypeLinkage === "2") {
  //     if (initialValues.arrayLinkageFamily.length === 0) {
  //       setValue("arrayLinkageFamily", []);
  //     }
  //   }
  // }, [watchTypeLinkage]);

  // const getReniecData = useCallback(async () => {
  //   if (watchDocType !== DocType.DNI || watchDocNumber.length !== 8) return;
  //   const data = await onDocumentReniec(watchDocNumber);
  //   setValue("firstName", data.givenNames, { shouldValidate: true });
  //   setValue("maternalLastName", data.lastNameMother, { shouldValidate: true });
  //   setValue("paternalLastName", data.lastNameFather, { shouldValidate: true });
  // }, [watchDocType, watchDocNumber, onDocumentReniec, setValue]);

  const { registerMutation, isPendingRegister } =
    useRegisterVinculation(setIsCompleted);

  const { onVinculation } = useVinculationData({
    setCompleted: setIsCompleted,
  });

  const getReniecData = useCallback(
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


  const getSunatData = useCallback(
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

  const onSubmit = async (data: LinkageDataSchema) => {
    const dataFormat = formatLinkageDataAdapter({
      generalData,
      linkageData: data,
      clientCode,
      vinculationCoril,
      company: companyCode,
      mainCustomerPooled,
      actionCard,
      userName: userName
    });

    setInitialValues(data);

    await registerMutation(dataFormat);
  };

  useInitialFormReset({
    initialValues,
    reset,
    isCompleted,
  });

  // useEffect(() => {
  //   if (isFirstRender.current) {
  //     isFirstRender.current = false;
  //     return;
  //   }
  //   getReniecData();
  // }, [getReniecData]);

  // useEffect(() => {
  //   if (isFirstRenderRuc.current) {
  //     isFirstRenderRuc.current = false;
  //     return;
  //   }

  //   const getReniecIsPep = async () => {
  //     if (watchRuc && watchRuc.length === 11) {
  //       const data = await onDataSunatByRuc(watchRuc);
  //       setValue("businessName", data.socialReason, { shouldValidate: true });
  //     }
  //   };
  //   getReniecIsPep();
  // }, [watchRuc]);

  // useEffect(() => {
  //   if (watchisPEP === "0") {
  //     setValue("typeLinkage", "", { shouldValidate: true });
  //     setValue("documentType", "", { shouldValidate: true });
  //     setValue("documentNumber", "", { shouldValidate: true });
  //     setValue("firstName", "", { shouldValidate: true });
  //     setValue("paternalLastName", "", { shouldValidate: true });
  //     setValue("maternalLastName", "", { shouldValidate: true });
  //     setValue("relationshipType", "", { shouldValidate: true });
  //     setValue("ruc", "", { shouldValidate: true });
  //     setValue("businessName", "", { shouldValidate: true });
  //     setValue("participationPercentage", "", { shouldValidate: true });
  //   }
  // }, [watchisPEP]);

  return {
    control,
    handleSubmit: handleSubmit(onSubmit),
    isValid: isValid,
    dataDocuments,
    isFetchingDocumentReniec,
    watchisPEP,
    errors,
    watch,
    watchHasPublicFunctions,
    dataTypesRelationships,
    isPendingDataSunatByRuc,
    typeAccount,
    watchTypeLinkage,
    // watchDocType,
    loadingReniecFamiliarVinculation,
    getReniecData,
    loadingSunatJuridicalVinculation,
    getSunatData,
    dataTypesVinculationPj,
    getValues
  };
};
