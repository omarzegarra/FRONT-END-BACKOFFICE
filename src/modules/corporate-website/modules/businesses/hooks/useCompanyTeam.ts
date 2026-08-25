"use client";

import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { BusinessProfileTeamSection } from "../interfaces/BusinessProfile";
import { getTeamData, saveTeamData } from "../services/team.service";
import { mapTeamResponseToSection } from "../adapters/team-response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { businessTeamSchema } from "../../../schemas/business-team.schema";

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

export function useCompanyTeam(companyId: number, enabled: boolean = true) {
  const queryClient = useQueryClient();
  const [teamSection, setTeamSection] =
    useState<BusinessProfileTeamSection | null>(null);

  const {
    data: response,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.companyTeam(companyId),
    queryFn: () => getTeamData(companyId),
    enabled: companyId > 0 && enabled,
  });

  useEffect(() => {
    if (!enabled || companyId <= 0) {
      setTeamSection(null);
      return;
    }
    if (response?.data) {
      setTeamSection(mapTeamResponseToSection(response.data));
    }
  }, [response, companyId, enabled]);

  useEffect(() => {
    if (enabled && companyId > 0 && isQueryError) {
      toast.error("No se pudo cargar la configuración de Equipo.");
    }
  }, [companyId, isQueryError, enabled]);

  const updateTeamSection = useCallback(
    (patch: Partial<BusinessProfileTeamSection>) => {
      setTeamSection((prev) => (prev ? { ...prev, ...patch } : null));
    },
    []
  );

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-company-team", companyId],
    mutationFn: (section: BusinessProfileTeamSection) =>
      saveTeamData(companyId, section),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.companyTeam(companyId),
      });
      toast.success("¡Datos de Equipo guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving company team:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar el equipo."
      );
    },
  });

  const saveTeam = useCallback(
    (
      patch?: Partial<BusinessProfileTeamSection>,
      sectionToValidate?: BusinessProfileTeamSection | null,
    ) => {
      const base = sectionToValidate ?? teamSection;
      if (!base) return;
      const dataToSave = patch ? { ...base, ...patch } : base;
      try {
        businessTeamSchema.validateSync(dataToSave, { abortEarly: false });
      } catch (err) {
        const msg = getFirstValidationMessage(err);
        toast.warning(msg ?? "Complete los campos obligatorios en Equipo.");
        return;
      }
      saveMutation.mutate(dataToSave);
    },
    [teamSection, saveMutation],
  );

  return {
    teamSection,
    updateTeamSection,
    saveTeam,
    isLoading: isQueryLoading,
    isSaving: saveMutation.isPending,
  };
}
