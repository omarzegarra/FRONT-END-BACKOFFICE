import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { useModalRelatedState } from "../store/useModalRelatedState";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCompaniesRelatedList } from "./useCompaniesRelatedList";
import { useRelationsRelatedList } from "./useRelationsRelatedList";
import { useRelatedTypesList } from "./useRelatedTypesList";
import { useDocumentTypesRelatedList } from "./useDocumentTypesRelatedList";
import { usePersonTypesRelatedList } from "./usePersonTypesRelatedList";
import { useCountriesRelatedList } from "./useCountriesRelatedList";
import { useChargesRelatedList } from "./useChargesRelatedList";
import { useAssociationsRelatedList } from "./useAssociationsRelatedList";
import { useWorkingCompaniesRelatedList } from "./useWorkingCompaniesRelatedList";
import {
  RelatedManagementData,
  relatedManagementSchema,
} from "../schema/related-management.schema";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  registerRelated,
  updateRelated,
} from "../services/related-management.service";

import {
  mapCurrencyToFormat,
  mapFormDataToRelatedRegisterBody,
  mapFormDataToRelatedUpdateBody,
} from "../adapter/related-management.adapter";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { toast } from "react-toastify";
import { useGetRelatedById } from "./useGetRelatedById";
import { useDocumentReniec } from "@global/hooks/useDocumentReniec";
import { useDataSunatByRuc } from "modules/customer-registration/hooks/customer-registration/useDataSunatByRuc";
import { useGetBankingData } from "modules/customer-registration/hooks/customer-registration/useGetBankingData";
import { useRelatedPermissions } from "./useRelatedPermissions";

const PERSON_TYPE_NATURAL = "1";
const PERSON_TYPE_JURIDICA = "2";
const DOCUMENT_TYPE_OTRO = "4";
const DOCUMENT_TYPE_RUC = "6";
const NATURAL_PERSON_DOCUMENT_TYPES = ["1", "3", "5", "7", "8"];
const JURIDICAL_PERSON_TYPES = ["2", "3"];

// "YYYY-MM-DD" pasado directo a `new Date(...)` se interpreta como UTC, no
// como hora local -- en Peru (UTC-5) eso corre la fecha un dia hacia atras.
// Construir con los componentes Y/M/D evita ese corrimiento.
const parseLocalMidnight = (value) => {
  if (typeof value === "string") {
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) {
      const [, year, month, day] = match;
      return new Date(Number(year), Number(month) - 1, Number(day));
    }
  }
  const date = new Date(value);
  date.setHours(0, 0, 0, 0);
  return date;
};

const compareDates = (startDate, endDate) => {
  if (!startDate || !endDate) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const start = parseLocalMidnight(startDate);
  const end = parseLocalMidnight(endDate);

  if (start <= today && end >= today) {
    return "A";
  }

  return "I";
};

const DEFAULT_VALUES = {
  charge: "",
  company: "",
  country: "",
  documentNumber: "",
  endDate: "",
  percentageParticipation: 0,
  relation: "",
  socialReason: "",
  startDate: "",
  state: "",
  typeDocument: "",
  typeVinculation: "",
  whatCompanyIsLinked: [],
  workingCompany: "",
  personType: "",
  familyLinkage: false,
  familyLinkageRefs: [],
  linkageCriteria: "",
};

export const useRelatedManagementModal = () => {
  const isOpenModal = useModalRelatedState((state) => state.isOpen);
  const onCloseModal = useModalRelatedState((state) => state.closeModal);
  const currentRelated = useModalRelatedState((state) => state.currentRelated);
  const { related } = useGetRelatedById();

  const userCode = useAuthStore((state) => state.user);
  const setLoader = useLoaderStore((state) => state.setLoader);

  const {
    control,
    formState: { isValid, errors },
    reset,
    watch,
    setValue,
    handleSubmit,
  } = useForm<RelatedManagementData>({
    resolver: yupResolver(relatedManagementSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "all",
  });

  const { permisos } = useRelatedPermissions();

  const { companiesRelatedList = [] } = useCompaniesRelatedList();
  const { relationsRelatedList = [] } = useRelationsRelatedList();
  const { relatedTypesList = [] } = useRelatedTypesList();
  const { documentTypesRelatedList = [] } = useDocumentTypesRelatedList();
  const { personTypesRelatedList = [] } = usePersonTypesRelatedList();
  const { countriesRelatedList = [] } = useCountriesRelatedList();
  const { chargesRelatedList = [] } = useChargesRelatedList();
  const { associationsRelatedList = [] } = useAssociationsRelatedList();
  const { workingCompaniesList = [] } = useWorkingCompaniesRelatedList();
  const { currenciesData = [] } = useGetBankingData();

  const watchStartDate = watch("startDate");
  const watchEndDate = watch("endDate");
  const queryClient = useQueryClient();
  const watchIsFinanced = watch("isFinanced")

  useEffect(() => {
    const state = compareDates(watchStartDate, watchEndDate);

    if (state) {
      setValue("state", state, { shouldValidate: true });
      return
    }

    if (watchStartDate) {
      setValue("state", "A", { shouldValidate: true });
    }

  }, [watchStartDate, watchEndDate, setValue]);

  useEffect(() => {
    if (!watchIsFinanced) {
      setValue("financingCurrency", "", { shouldValidate: true });
      setValue("financingAmount", 0, { shouldValidate: true });
    }
  }, [watchIsFinanced, setValue]);

  const { onDocumentReniec, isFetchingDocumentReniec } = useDocumentReniec();
  const { onDataSunatByRuc, isPendingDataSunatByRuc } = useDataSunatByRuc();

  const { fields: familyLinkageFields, append: appendFamilyLinkageRef, remove: removeFamilyLinkageRef } = useFieldArray({
    control,
    name: "familyLinkageRefs",
  });

  const watchFamilyLinkage = watch("familyLinkage");

  useEffect(() => {
    if (!watchFamilyLinkage) {
      setValue("familyLinkageRefs", [], { shouldValidate: true });
      return;
    }
    if (familyLinkageFields.length === 0) {
      appendFamilyLinkageRef({ documentType: "", documentNumber: "", name: "" });
    }
  }, [watchFamilyLinkage]);

  // Autocompletar Nombre/Razón social de cada fila del sub-formulario de
  // parentesco. Usa su propia instancia de los hooks de RENIEC/SUNAT (no la
  // del campo principal) porque el estado "isPending" de useMutation es por
  // instancia -- compartir la misma instancia con el campo principal hacía
  // que el spinner de una fila encendiera el isLoading del campo principal
  // en vez del de la fila que lo disparó. Y como esa misma instancia también
  // se compartía entre TODAS las filas, el spinner de la fila 2 encendía el
  // de la fila 1 -- se trackea por índice en loadingFamilyRefIndexes para
  // que cada fila sea independiente.
  const { onDocumentReniec: onDocumentReniecRef } = useDocumentReniec();
  const { onDataSunatByRuc: onDataSunatByRucRef } = useDataSunatByRuc();
  const [loadingFamilyRefIndexes, setLoadingFamilyRefIndexes] = useState<Set<number>>(new Set());

  // Solo debe llamar a RENIEC/SUNAT si el número de documento de esa fila
  // realmente cambió -- si no, cada blur al editar (sin tocar el valor)
  // dispararía la búsqueda de nuevo y pisaría el nombre ya guardado.
  const familyRefDocSnapshotRef = useRef<Record<number, string>>({});

  const lookupFamilyRefData = useCallback(async (index: number, docType: string, docNumber: string) => {
    if (familyRefDocSnapshotRef.current[index] === docNumber) return;
    familyRefDocSnapshotRef.current[index] = docNumber;

    const isDni = docType === "1" && docNumber?.length === 8;
    const isRuc = docType === "6" && docNumber?.length === 11;
    if (!isDni && !isRuc) return;

    setLoadingFamilyRefIndexes((prev) => new Set(prev).add(index));
    try {
      if (isDni) {
        const data = await onDocumentReniecRef(docNumber);
        setValue(`familyLinkageRefs.${index}.name`, data.fullName, { shouldValidate: true });
        return;
      }
      const data = await onDataSunatByRucRef(docNumber);
      setValue(`familyLinkageRefs.${index}.name`, data.socialReason, { shouldValidate: true });
    } finally {
      setLoadingFamilyRefIndexes((prev) => {
        const next = new Set(prev);
        next.delete(index);
        return next;
      });
    }
  }, [onDocumentReniecRef, onDataSunatByRucRef, setValue]);

  const watchFamilyLinkageRefs = useWatch({ control, name: "familyLinkageRefs" });

  useEffect(() => {
    (watchFamilyLinkageRefs ?? []).forEach((ref, index) => {
      if (!ref?.documentType || !ref?.documentNumber) return;
      lookupFamilyRefData(index, ref.documentType, ref.documentNumber);
    });
  }, [watchFamilyLinkageRefs, lookupFamilyRefData]);

  const isFirstRender = useRef(true);
  const watchDocNumber = watch("documentNumber");
  const watchDocType = watch("typeDocument");

  useEffect(() => {
    if(!watchDocType) return
    if (currentRelated && !isFirstRender.current) return;
    setValue("documentNumber", "", { shouldValidate: true });
    setValue("socialReason", "", { shouldValidate: true });
  }, [watchDocType]);

  useEffect(() => {
    if (!watchDocType) return;
    if (currentRelated && !isFirstRender.current) return;

    if (NATURAL_PERSON_DOCUMENT_TYPES.includes(watchDocType)) {
      setValue("personType", PERSON_TYPE_NATURAL, { shouldValidate: true });
      return;
    }

    if (watchDocType === DOCUMENT_TYPE_RUC || watchDocType === DOCUMENT_TYPE_OTRO) {
      setValue("personType", "", { shouldValidate: true });
    }
  }, [watchDocType, setValue]);

  const getReniecAndSunatData = useCallback(async () => {
    if (watchDocNumber.length === 8 && watchDocType === "1") {
      const data = await onDocumentReniec(watchDocNumber);
      setValue("socialReason", data.fullName);
    }

    if (watchDocNumber.length === 11 && watchDocType === "6") {
      const data = await onDataSunatByRuc(watchDocNumber);
      setValue("socialReason", data.socialReason);
    }
  }, [setValue, watchDocNumber]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (currentRelated) return;
    getReniecAndSunatData();
  }, [getReniecAndSunatData]);

  const handleClose = () => {
    reset(DEFAULT_VALUES);
    onCloseModal();
  };

  const { mutateAsync, isPending: isPendingRegister } = useMutation({
    mutationKey: ["addRelated"],
    mutationFn: async (body: RelatedManagementData) => {
      const raw = mapFormDataToRelatedRegisterBody({
        ...body,
        codusu: userCode,
      });
      return registerRelated(raw);
    },
    onMutate: () => setLoader(true),
    onSuccess: (data) => {
      if (data.status === "ERROR") return toast.error(data.message);

      handleClose();
      queryClient.invalidateQueries({
        queryKey: ["related-list"],
      });
      toast.success(data.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: () => setLoader(false),
  });

  const { mutateAsync: updateMutationAsync, isPending: isPendingUpdate } = useMutation({
    mutationKey: ["updateRelated"],
    mutationFn: async (body: RelatedManagementData) => {
      const raw = mapFormDataToRelatedUpdateBody({
        ...body,
        codusu: userCode,
        codPerson: related.personId,
      });
      return updateRelated(related.linkageId, raw);
    },
    onMutate: () => setLoader(true),
    onSuccess: (data) => {
      if (data.status === "ERROR") return toast.error(data.message);

      handleClose();
      queryClient.invalidateQueries({
        queryKey: ["related-list"],
      });
      queryClient.invalidateQueries({
        queryKey: ["rejected-list"],
      });
      toast.success(data.message);
    },
    onError: (err) => {
      toast.error(err.message);
    },
    onSettled: () => setLoader(false),
  });

  const onSubmit = async (data: RelatedManagementData) => {
    if (!currentRelated?.id && !related?.personId) {
      await mutateAsync(data);
      return;
    }

    await updateMutationAsync(data);
  };

  useEffect(() => {
    if (!currentRelated?.id) return;

    setValue("company", related.companyCode, { shouldValidate: true });
    setValue("relation", related.relationId, { shouldValidate: true });
    setValue("charge", related.positionId ? String(related.positionId) : "", {
      shouldValidate: true,
    });
    setValue("typeVinculation", related.linkageTypeId, {
      shouldValidate: true,
    });
    setValue("whatCompanyIsLinked", related.linkedCompanies, {
      shouldValidate: true,
    });
    setValue(
      "typeDocument",
      related.documentType ? String(related.documentType) : "",
      { shouldValidate: true },
    );
    setValue("documentNumber", related.documentNumber, {
      shouldValidate: true,
    });
    setValue("socialReason", related.fullName, { shouldValidate: true });
    setValue("country", related.countryCode, { shouldValidate: true });
    setValue("percentageParticipation", related.participationPercentage, {
      shouldValidate: true,
    });
    setValue("startDate", related.startDate, { shouldValidate: true });
    setValue("endDate", related.endDate ?? "", { shouldValidate: true });
    setValue("state", related.status, { shouldValidate: true });
    setValue("isFinanced", related.isFinanced);
    setValue("financingCurrency", related.financingCurrency ? String(related.financingCurrency) : "", { shouldValidate: true });
    setValue("financingAmount", related.financingAmount ?? 0);
    setValue("linkageSubtype", related.linkageSubtype ?? "");
    setValue("workingCompany", related.workingCompany ?? "", { shouldValidate: true });
    setValue("familyLinkage", !!related.familyLinkage, { shouldValidate: true });
    setValue("familyLinkageRefs", related.familyLinkageRefs?.length ? related.familyLinkageRefs : [], { shouldValidate: true });
    familyRefDocSnapshotRef.current = {};
    (related.familyLinkageRefs ?? []).forEach((ref, idx) => {
      familyRefDocSnapshotRef.current[idx] = ref.documentNumber;
    });
    setValue("linkageCriteria", related.linkageCriteria ?? "", { shouldValidate: true });
    const docType = String(related.documentType);
    const personTypeValue = related.personType
      || (NATURAL_PERSON_DOCUMENT_TYPES.includes(docType) ? PERSON_TYPE_NATURAL
        : docType === DOCUMENT_TYPE_RUC ? PERSON_TYPE_JURIDICA
        : "");
    setValue("personType", personTypeValue, { shouldValidate: true });
  }, [currentRelated, related, setValue]);

  return {
    isOpenModal,
    onCloseModal,
    related,
    control,
    isValid,
    companiesRelatedList,
    relationsRelatedList,
    relatedTypesList,
    documentTypesRelatedList,
    personTypesRelatedList: watchDocType === DOCUMENT_TYPE_RUC
      ? personTypesRelatedList.filter((t) => JURIDICAL_PERSON_TYPES.includes(t.value))
      : personTypesRelatedList,
    isPersonTypeEditable: watchDocType === DOCUMENT_TYPE_OTRO || watchDocType === DOCUMENT_TYPE_RUC,
    watchDocType,
    countriesRelatedList,
    chargesRelatedList,
    associationsRelatedList,
    watchStartDate,
    handleClose,
    handleSubmit: handleSubmit(onSubmit),
    isFetchingDocumentReniec,
    isPendingDataSunatByRuc,
    errors,
    currentRelated,
    isPending: isPendingRegister || isPendingUpdate,
    watchIsFinanced,
    currencyList: currenciesData.map(mapCurrencyToFormat),
    permisos,
    workingCompaniesList,
    watchFamilyLinkage,
    familyLinkageFields,
    appendFamilyLinkageRef,
    removeFamilyLinkageRef,
    loadingFamilyRefIndexes,
  };
};
