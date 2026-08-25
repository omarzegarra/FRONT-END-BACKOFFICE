"use client";

import React, { useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { toast } from "react-toastify";
import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import type { LegalTabId } from "../constants";
import { LEGAL_TABS } from "../constants";
import {
  getActiveDataProtectionPolicy,
  saveDataProtectionPolicy,
} from "../services/data-protection.service";
import { mapDataProtectionResponseToForm } from "../adapters/data-protection-response.adapter";
import {
  getActiveTermsAndConditions,
  saveTermsAndConditions,
} from "../services/terms-and-conditions.service";
import { mapTermsAndConditionsResponseToForm } from "../adapters/terms-and-conditions-response.adapter";
import {
  getActiveComplaintsBook,
  saveComplaintsBook,
} from "../services/complaints-book.service";
import { mapComplaintsBookResponseToForm } from "../adapters/complaints-book-response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { getLegalSchemaForTab } from "../../../schemas/legal.schema";

function getFirstValidationMessage(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;

  if (
    "inner" in (errors as Record<string, unknown>) &&
    Array.isArray((errors as { inner?: unknown[] }).inner) &&
    (errors as { inner: unknown[] }).inner.length > 0
  ) {
    const first = (errors as { inner: unknown[] }).inner[0] as {
      message?: unknown;
    };
    if (first && typeof first.message === "string") {
      return first.message;
    }
  }

  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;

  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

const getDefaultSectionValues = (): LegalSectionFormValues => ({
  title: "",
  content: "",
  subtitle: "",
});

const getDefaultComplaintsBookValues = (): LegalSectionFormValues => ({
  title: "",
  content: "",
  description: "",
  note: "",
  buttonText: "",
  buttonUrl: "",
  confirmationTitle: "",
  confirmationText: "",
  destinationEmail: "",
});

const getInitialData = (): Record<LegalTabId, LegalSectionFormValues> => {
  const data = {} as Record<LegalTabId, LegalSectionFormValues>;
  LEGAL_TABS.forEach((tab) => {
    data[tab.id] =
      tab.id === "complaints-book"
        ? getDefaultComplaintsBookValues()
        : getDefaultSectionValues();
  });
  return data;
};

const LEGAL_TAB_IDS: LegalTabId[] = [
  "data-protection",
  "terms-and-conditions",
  "complaints-book",
];

function hasAccessToOption(opt: {
  pathName?: string;
  accesos?: string;
}): boolean {
  if (opt.accesos === "N") return false;
  if (opt.accesos === "Y") return true;
  if (opt.accesos === undefined || opt.accesos === null || opt.accesos === "")
    return true;
  return false;
}

export function useLegal(
  initialSlug?: LegalTabId,
  isActiveModule: boolean = true,
) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const options = useNavigationStore((state) => state.options);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const tabConfigs = useMemo(() => {
    if (moduleSelected?.pathName !== "corporate-website" || !options?.length) {
      return LEGAL_TABS;
    }
    const allowedPathNames = new Set(
      options
        .filter(
          (opt) =>
            hasAccessToOption(opt) &&
            LEGAL_TAB_IDS.includes(opt.pathName as LegalTabId),
        )
        .map((opt) => opt.pathName),
    );
    return LEGAL_TABS.filter((tab) => allowedPathNames.has(tab.id));
  }, [options, moduleSelected?.pathName]);

  const slugFromUrl = initialSlug ?? "data-protection";
  const [activeTab, setActiveTab] = useState<LegalTabId>(slugFromUrl);
  const [data, setData] =
    useState<Record<LegalTabId, LegalSectionFormValues>>(getInitialData);

  const methods = useForm<LegalSectionFormValues>({
    defaultValues: data[slugFromUrl],
  });

  const currentTabConfig =
    tabConfigs.find((t) => t.id === activeTab) ?? tabConfigs[0];
  const pageTitleForCurrentTab = currentTabConfig?.pageTitle ?? "Legal";

  useEffect(() => {
    const isAllowed = tabConfigs.some((t) => t.id === slugFromUrl);
    const firstAllowed = tabConfigs[0];
    if (firstAllowed && !isAllowed) {
      router.replace(firstAllowed.path);
      setActiveTab(firstAllowed.id);
      return;
    }
    setActiveTab(slugFromUrl);
  }, [slugFromUrl, tabConfigs, router]);

  useEffect(() => {
    methods.reset(data[activeTab]);
  }, [activeTab, data, methods]);

  const queryDataProtection = useQuery({
    queryKey: corporateWebsiteQueryKeys.dataProtection,
    queryFn: getActiveDataProtectionPolicy,
    enabled: isActiveModule && activeTab === "data-protection",
  });
  const queryTermsAndConditions = useQuery({
    queryKey: corporateWebsiteQueryKeys.termsAndConditions,
    queryFn: getActiveTermsAndConditions,
    enabled: isActiveModule && activeTab === "terms-and-conditions",
  });
  const queryComplaintsBook = useQuery({
    queryKey: corporateWebsiteQueryKeys.complaintsBook,
    queryFn: getActiveComplaintsBook,
    enabled: isActiveModule && activeTab === "complaints-book",
  });

  useEffect(() => {
    if (activeTab !== "data-protection" || !queryDataProtection.data) return;
    const mapped = mapDataProtectionResponseToForm(queryDataProtection.data);
    setData((prev) => ({ ...prev, "data-protection": mapped }));
    methods.reset(mapped);
  }, [activeTab, queryDataProtection.data, methods]);

  useEffect(() => {
    if (activeTab !== "terms-and-conditions" || !queryTermsAndConditions.data)
      return;
    const mapped = mapTermsAndConditionsResponseToForm(
      queryTermsAndConditions.data,
    );
    setData((prev) => ({ ...prev, "terms-and-conditions": mapped }));
    methods.reset(mapped);
  }, [activeTab, queryTermsAndConditions.data, methods]);

  useEffect(() => {
    if (activeTab !== "complaints-book" || !queryComplaintsBook.data) return;
    const mapped = mapComplaintsBookResponseToForm(queryComplaintsBook.data);
    setData((prev) => ({ ...prev, "complaints-book": mapped }));
    methods.reset(mapped);
  }, [activeTab, queryComplaintsBook.data, methods]);

  useEffect(() => {
    if (
      isActiveModule &&
      activeTab === "data-protection" &&
      queryDataProtection.isError
    ) {
      toast.error("No se pudo cargar la política de protección de datos.");
    }
  }, [activeTab, queryDataProtection.isError, isActiveModule]);
  useEffect(() => {
    if (
      isActiveModule &&
      activeTab === "terms-and-conditions" &&
      queryTermsAndConditions.isError
    ) {
      toast.error("No se pudieron cargar los términos y condiciones.");
    }
  }, [activeTab, queryTermsAndConditions.isError, isActiveModule]);
  useEffect(() => {
    if (
      isActiveModule &&
      activeTab === "complaints-book" &&
      queryComplaintsBook.isError
    ) {
      toast.error("No se pudo cargar el libro de reclamaciones.");
    }
  }, [activeTab, queryComplaintsBook.isError, isActiveModule]);

  const mutationDataProtection = useMutation({
    mutationKey: ["corporate-website", "save-data-protection"],
    mutationFn: (form: Pick<LegalSectionFormValues, "title" | "content">) =>
      saveDataProtectionPolicy(form),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.dataProtection,
      });
      toast.success("Cambios guardados correctamente.");
    },
    onError: () => {
      toast.error("Error al guardar.");
    },
  });
  const mutationTermsAndConditions = useMutation({
    mutationKey: ["corporate-website", "save-terms-and-conditions"],
    mutationFn: (form: Pick<
      LegalSectionFormValues,
      "title" | "subtitle" | "content"
    >) =>
      saveTermsAndConditions({
        title: form.title,
        subtitle: form.subtitle ?? "",
        content: form.content,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.termsAndConditions,
      });
      toast.success("Cambios guardados correctamente.");
    },
    onError: () => {
      toast.error("Error al guardar.");
    },
  });
  const mutationComplaintsBook = useMutation({
    mutationKey: ["corporate-website", "save-complaints-book"],
    mutationFn: (form: Pick<
      LegalSectionFormValues,
      | "title"
      | "description"
      | "note"
      | "buttonText"
      | "buttonUrl"
      | "confirmationTitle"
      | "confirmationText"
      | "destinationEmail"
    >) =>
      saveComplaintsBook({
        title: form.title,
        description: form.description ?? "",
        note: form.note ?? "",
        buttonText: form.buttonText ?? "",
        buttonUrl: form.buttonUrl ?? "",
        confirmationTitle: form.confirmationTitle ?? "",
        confirmationText: form.confirmationText ?? "",
        destinationEmail: form.destinationEmail ?? "",
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.complaintsBook,
      });
      toast.success("Cambios guardados correctamente.");
    },
    onError: () => {
      toast.error("Error al guardar.");
    },
  });

  const onSubmit = useCallback(
    async (formValues: LegalSectionFormValues) => {
      const schema = getLegalSchemaForTab(activeTab);
      try {
        await schema.validate(formValues, { abortEarly: false });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(msg ?? "Complete los campos obligatorios.");
        return;
      }
      setData((prev) => ({ ...prev, [activeTab]: { ...formValues } }));
      if (activeTab === "data-protection") {
        mutationDataProtection.mutate({
          title: formValues.title,
          content: formValues.content,
        });
        return;
      }
      if (activeTab === "terms-and-conditions") {
        mutationTermsAndConditions.mutate({
          title: formValues.title,
          subtitle: formValues.subtitle ?? "",
          content: formValues.content,
        });
        return;
      }
      if (activeTab === "complaints-book") {
        mutationComplaintsBook.mutate({
          title: formValues.title,
          description: formValues.description ?? "",
          note: formValues.note ?? "",
          buttonText: formValues.buttonText ?? "",
          buttonUrl: formValues.buttonUrl ?? "",
          confirmationTitle: formValues.confirmationTitle ?? "",
          confirmationText: formValues.confirmationText ?? "",
          destinationEmail: formValues.destinationEmail ?? "",
        });
        return;
      }
      toast.success("Cambios guardados correctamente.");
    },
    [
      activeTab,
      mutationDataProtection,
      mutationTermsAndConditions,
      mutationComplaintsBook,
    ],
  );

  const isLoading =
    (activeTab === "data-protection" && queryDataProtection.isFetching) ||
    (activeTab === "terms-and-conditions" &&
      queryTermsAndConditions.isFetching) ||
    (activeTab === "complaints-book" && queryComplaintsBook.isFetching) ||
    mutationDataProtection.isPending ||
    mutationTermsAndConditions.isPending ||
    mutationComplaintsBook.isPending;

  const handleSubmit = methods.handleSubmit(onSubmit);

  const handleTabChange = useCallback(
    (_: React.SyntheticEvent, value: LegalTabId) => {
      const tab = tabConfigs.find((t) => t.id === value);
      if (tab?.path) router.push(tab.path);
    },
    [router, tabConfigs],
  );

  return {
    methods,
    onSubmit: handleSubmit,
    isLoading,
    activeTab,
    setActiveTab,
    handleTabChange,
    tabConfigs,
    pageTitleForCurrentTab,
  };
}
