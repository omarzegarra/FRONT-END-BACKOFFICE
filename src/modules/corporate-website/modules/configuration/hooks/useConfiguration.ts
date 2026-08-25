"use client";

import React, { useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigationStore } from "modules/navigation/store/useNavigationStore";
import { toast } from "react-toastify";
import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import type { ConfigurationTabId } from "../constants";
import { CONFIGURATION_TABS } from "../constants";
import {
  getGeneralConfiguration,
  saveGeneralConfiguration,
} from "../services/general-configuration.service";
import {
  getFormsSettings,
  saveFormsSettings,
} from "../services/forms-settings.service";
import { mapGeneralConfigurationResponseToForm } from "../adapters/general-configuration-response.adapter";
import { mapFormsSettingsResponseToForm } from "../adapters/forms-settings-response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { FORMS_COMPANY_KEY_TO_ID } from "../types/forms-settings-api.types";
import { configurationGeneralSchema } from "../../../schemas/configuration-general.schema";
import { configurationFormsSchema } from "../../../schemas/configuration-forms.schema";

const CONFIGURATION_TAB_IDS: ConfigurationTabId[] = ["general", "form"];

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

function getDefaultGeneralValues(): ConfigurationSectionFormValues {
  return {
    corporateDataVisible: true,
    headerLogo: null,
    footerLogo: null,
    favicon: null,
    availableLanguages: ["es", "en"],
    primaryColor: "#D71344",
    secondaryColor: "#D71344",
    socialSeoVisible: true,
    showFacebook: true,
    facebookUrl: "",
    showInstagram: true,
    instagramUrl: "",
    showLinkedin: true,
    linkedinUrl: "",
    seoTitle: "",
    seoDescription: "",
  };
}

function getDefaultFormValues(): ConfigurationSectionFormValues {
  return {
    contactFormVisible: true,
    contactCompany: "",
    contactTitle: "",
    contactPhone: "",
    contactWhatsapp: "",
    contactAddress: "",
    contactButtonText: "",
    contactConfirmTitle: "",
    contactConfirmText: "",
    contactEmails: [""],
    workFormVisible: true,
    workTitle: "",
    workDescription: "",
    workButtonText: "",
    workButtonUrl: "",
    workImage: null,
    corilFormVisible: true,
    corilLogoVisible: true,
    corilLogoUrl: "grupo-coril-logo.webp",
  };
}

const getInitialData = (): Record<ConfigurationTabId, ConfigurationSectionFormValues> => {
  return {
    general: getDefaultGeneralValues(),
    form: getDefaultFormValues(),
  };
};

function getFirstValidationMessage(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;
  if (
    "inner" in (errors as Record<string, unknown>) &&
    Array.isArray((errors as { inner?: unknown[] }).inner) &&
    (errors as { inner: unknown[] }).inner.length > 0
  ) {
    const first = (errors as { inner: unknown[] }).inner[0] as { message?: unknown };
    if (first && typeof first.message === "string") return first.message;
  }
  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;
  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

export function useConfiguration(
  initialSlug?: ConfigurationTabId,
  isActiveModule: boolean = true,
) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const options = useNavigationStore((state) => state.options);
  const moduleSelected = useNavigationStore((state) => state.moduleSelected);

  const tabConfigs = useMemo(() => {
    if (moduleSelected?.pathName !== "corporate-website" || !options?.length) {
      return CONFIGURATION_TABS;
    }
    const allowedPathNames = new Set(
      options
        .filter(
          (opt) =>
            hasAccessToOption(opt) &&
            CONFIGURATION_TAB_IDS.includes(opt.pathName as ConfigurationTabId),
        )
        .map((opt) => opt.pathName),
    );
    return CONFIGURATION_TABS.filter((tab) => allowedPathNames.has(tab.id));
  }, [options, moduleSelected?.pathName]);

  const slugFromUrl = initialSlug ?? "general";
  const [activeTab, setActiveTab] = useState<ConfigurationTabId>(slugFromUrl);
  const [data, setData] =
    useState<Record<ConfigurationTabId, ConfigurationSectionFormValues>>(
      getInitialData,
    );

  const methods = useForm<ConfigurationSectionFormValues>({
    defaultValues: data[slugFromUrl] ?? {},
  });

  const currentTabConfig =
    tabConfigs.find((t) => t.id === activeTab) ?? tabConfigs[0];
  const pageTitleForCurrentTab =
    currentTabConfig?.pageTitle ?? "Configuración";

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
    methods.reset(data[activeTab] ?? {});
  }, [activeTab, data, methods]);

  const queryGeneralConfig = useQuery({
    queryKey: corporateWebsiteQueryKeys.generalConfiguration,
    queryFn: getGeneralConfiguration,
    enabled: isActiveModule && activeTab === "general",
  });

  const watchedCompanyKey = (methods.watch("contactCompany") as string | undefined)
    ?.toLowerCase();
  const formsCompanyId =
    (watchedCompanyKey && FORMS_COMPANY_KEY_TO_ID[watchedCompanyKey]) || 1;

  const queryFormsSettings = useQuery({
    queryKey: [...corporateWebsiteQueryKeys.formsSettings, formsCompanyId],
    queryFn: () => getFormsSettings(formsCompanyId),
    enabled: isActiveModule && activeTab === "form",
  });

  useEffect(() => {
    if (activeTab !== "general" || !queryGeneralConfig.data) return;
    const mapped = mapGeneralConfigurationResponseToForm(queryGeneralConfig.data);
    setData((prev) => ({ ...prev, general: mapped }));
    methods.reset(mapped);
  }, [activeTab, queryGeneralConfig.data, methods]);

  useEffect(() => {
    if (activeTab !== "form" || !queryFormsSettings.data) return;
    const mapped = mapFormsSettingsResponseToForm(queryFormsSettings.data);
    setData((prev) => ({ ...prev, form: mapped }));
    methods.reset(mapped);
  }, [activeTab, queryFormsSettings.data, methods]);

  useEffect(() => {
    if (
      isActiveModule &&
      activeTab === "general" &&
      queryGeneralConfig.isError
    ) {
      toast.error("No se pudo cargar la configuración general.");
    }
  }, [activeTab, queryGeneralConfig.isError, isActiveModule]);

  useEffect(() => {
    if (
      isActiveModule &&
      activeTab === "form" &&
      queryFormsSettings.isError
    ) {
      toast.error("No se pudo cargar la configuración de formularios.");
    }
  }, [activeTab, queryFormsSettings.isError, isActiveModule]);

  const saveGeneralMutation = useMutation({
    mutationKey: ["corporate-website", "save-general-configuration"],
    mutationFn: saveGeneralConfiguration,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.generalConfiguration,
      });
      toast.success("¡Datos de Configuración General guardados exitosamente!");
    },
    onError: () => {
      toast.error("Error al guardar.");
    },
  });

  const saveFormsMutation = useMutation({
    mutationKey: ["corporate-website", "save-forms-settings"],
    mutationFn: saveFormsSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.formsSettings,
      });
      toast.success("¡Datos de Formularios guardados exitosamente!");
    },
    onError: () => {
      toast.error("Error al guardar.");
    },
  });

  const onSubmit = useCallback(
    async (formValues: ConfigurationSectionFormValues) => {
      setData((prev) => ({ ...prev, [activeTab]: formValues }));

      if (activeTab === "general") {
        try {
          configurationGeneralSchema.validateSync(formValues, {
            abortEarly: false,
          });
        } catch (err) {
          const msg = getFirstValidationMessage(err);
          toast.warning(
            msg ?? "Complete los campos obligatorios de Configuración general.",
          );
          return;
        }
        saveGeneralMutation.mutate(formValues);
        return;
      }

      if (activeTab === "form") {
        try {
          configurationFormsSchema.validateSync(formValues, {
            abortEarly: false,
          });
        } catch (err) {
          const msg = getFirstValidationMessage(err);
          toast.warning(
            msg ?? "Complete los campos obligatorios de Configuración de formularios.",
          );
          return;
        }
        saveFormsMutation.mutate(formValues);
        return;
      }

      await new Promise((r) => setTimeout(r, 500));
      toast.success("Cambios guardados correctamente.");
    },
    [activeTab, saveGeneralMutation, saveFormsMutation],
  );

  const onQuickSave = useCallback(() => {
    const currentValues = methods.getValues();

    if (activeTab === "general") {
      try {
        configurationGeneralSchema.validateSync(currentValues, {
          abortEarly: false,
        });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(
          msg ?? "Complete los campos obligatorios de Configuración general.",
        );
        return;
      }
      saveGeneralMutation.mutate(currentValues);
      return;
    }

    if (activeTab === "form") {
      try {
        configurationFormsSchema.validateSync(currentValues, {
          abortEarly: false,
        });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(
          msg ?? "Complete los campos obligatorios de Configuración de formularios.",
        );
        return;
      }
      saveFormsMutation.mutate(currentValues);
      return;
    }
  }, [activeTab, methods, saveGeneralMutation, saveFormsMutation]);

  const handleSubmit = methods.handleSubmit(onSubmit);

  const handleTabChange = useCallback(
    (_: React.SyntheticEvent, value: ConfigurationTabId) => {
      const tab = tabConfigs.find((t) => t.id === value);
      if (tab?.path) router.push(tab.path);
    },
    [router, tabConfigs],
  );

  const isLoading =
    (activeTab === "general" && queryGeneralConfig.isFetching) ||
    (activeTab === "form" && queryFormsSettings.isFetching) ||
    saveGeneralMutation.isPending ||
    saveFormsMutation.isPending;

  return {
    methods,
    onSubmit: handleSubmit,
    onQuickSave,
    isLoading,
    activeTab,
    setActiveTab,
    handleTabChange,
    tabConfigs,
    pageTitleForCurrentTab,
  };
}
