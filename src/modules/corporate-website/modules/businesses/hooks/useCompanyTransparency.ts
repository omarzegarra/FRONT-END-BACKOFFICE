"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { BusinessProfileTransparencySection } from "../interfaces/BusinessProfile";
import {
  getTransparencyData,
  saveTransparencyData,
} from "../services/transparency.service";
import { mapTransparencyResponseToSection } from "../adapters/transparency-response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { businessTransparencySchema } from "../../../schemas/business-transparency.schema";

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

export function useCompanyTransparency(companyId: number, enabled: boolean = true) {
  const queryClient = useQueryClient();
  const [transparencySection, setTransparencySection] =
    useState<BusinessProfileTransparencySection | null>(null);
  const transparencySectionRef = useRef<BusinessProfileTransparencySection | null>(null);

  const {
    data: response,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.companyTransparency(companyId),
    queryFn: () => getTransparencyData(companyId),
    enabled: companyId > 0 && enabled,
  });

  useEffect(() => {
    if (!enabled || companyId <= 0) {
      setTransparencySection(null);
      transparencySectionRef.current = null;
      return;
    }
    if (response?.data) {
      const mapped = mapTransparencyResponseToSection(response.data);
      setTransparencySection(mapped);
      transparencySectionRef.current = mapped;
    }
  }, [response, companyId, enabled]);

  useEffect(() => {
    if (enabled && companyId > 0 && isQueryError) {
      toast.error("No se pudo cargar la configuración de Transparencia.");
    }
  }, [companyId, isQueryError, enabled]);

  const updateTransparencySection = useCallback(
    (patch: Partial<BusinessProfileTransparencySection>) => {
      setTransparencySection((prev) => {
        const next = prev ? { ...prev, ...patch } : null;
        transparencySectionRef.current = next;
        return next;
      });
    },
    []
  );

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-company-transparency", companyId],
    mutationFn: (section: BusinessProfileTransparencySection) =>
      saveTransparencyData(companyId, section),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.companyTransparency(companyId),
      });
      toast.success("¡Datos de Transparencia guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving company transparency:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar la transparencia."
      );
    },
  });

  const saveTransparency = useCallback(
    (patch?: Partial<BusinessProfileTransparencySection>) => {
      const latest = transparencySectionRef.current;
      if (!latest) return;
      const toSave = patch ? { ...latest, ...patch } : latest;
      try {
        businessTransparencySchema.validateSync(toSave, { abortEarly: false });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(msg ?? "Complete los campos obligatorios en Transparencia.");
        return;
      }
      saveMutation.mutate(toSave);
    },
    [saveMutation],
  );

  return {
    transparencySection,
    updateTransparencySection,
    saveTransparency,
    isLoading: isQueryLoading,
    isSaving: saveMutation.isPending,
  };
}
