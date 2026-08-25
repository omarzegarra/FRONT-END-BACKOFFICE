"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { BusinessProfileAboutSection } from "../interfaces/BusinessProfile";
import {
  getCompanyAboutData,
  saveCompanyAboutData,
} from "../services/company-about.service";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { getBusinessAboutSchema } from "../../../schemas/business-about.schema";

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

export function useCompanyAbout(
  companyId: number,
  enabled: boolean = true,
  companyAbbreviation?: string,
) {
  const queryClient = useQueryClient();
  const [aboutSection, setAboutSection] =
    useState<BusinessProfileAboutSection | null>(null);
  const aboutSectionRef = useRef<BusinessProfileAboutSection | null>(null);

  const {
    data: sectionData,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.companyAbout(companyId),
    queryFn: () => getCompanyAboutData(companyId),
    enabled: companyId > 0 && enabled,
  });

  useEffect(() => {
    if (!enabled || companyId <= 0) {
      setAboutSection(null);
      aboutSectionRef.current = null;
      return;
    }
    if (sectionData) {
      setAboutSection(sectionData);
      aboutSectionRef.current = sectionData;
    }
  }, [sectionData, companyId, enabled]);

  useEffect(() => {
    if (aboutSection !== null) {
      aboutSectionRef.current = aboutSection;
    }
  }, [aboutSection]);

  useEffect(() => {
    if (enabled && companyId > 0 && isQueryError) {
      toast.error("No se pudo cargar la configuración de Sobre la empresa.");
    }
  }, [companyId, isQueryError, enabled]);

  const updateAboutSection = useCallback(
    (patch: Partial<BusinessProfileAboutSection>) => {
      setAboutSection((prev) => {
        if (!prev) return null;
        const next = { ...prev, ...patch } as BusinessProfileAboutSection;
        aboutSectionRef.current = next;
        return next;
      });
    },
    [],
  );

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-company-about", companyId],
    mutationFn: (section: BusinessProfileAboutSection) =>
      saveCompanyAboutData(companyId, section),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.companyAbout(companyId),
      });
      toast.success("¡Datos de Sobre la empresa guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving company about:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar Sobre la empresa.",
      );
    },
  });

  const saveAbout = useCallback(
    (
      patch?: Partial<BusinessProfileAboutSection>,
      sectionToValidate?: BusinessProfileAboutSection | null,
    ) => {
      const base = sectionToValidate ?? aboutSectionRef.current;
      const latest = base ?? null;
      if (!latest) return;
      const schema = getBusinessAboutSchema(companyAbbreviation);
      const toSave = patch ? { ...latest, ...patch } : latest;
      try {
        schema.validateSync(toSave, { abortEarly: false });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(
          msg ?? "Complete los campos obligatorios en Sobre la empresa.",
        );
        return;
      }
      saveMutation.mutate(toSave);
    },
    [saveMutation, companyAbbreviation],
  );

  return {
    aboutSection,
    updateAboutSection,
    saveAbout,
    isLoading: isQueryLoading,
    isSaving: saveMutation.isPending,
  };
}
