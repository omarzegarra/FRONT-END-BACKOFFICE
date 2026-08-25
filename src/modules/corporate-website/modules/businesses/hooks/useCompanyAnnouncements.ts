"use client";

import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { BusinessProfileAnnouncementSection } from "../interfaces/BusinessProfile";
import {
  getAnnouncementsData,
  saveAnnouncementsData,
} from "../services/announcements.service";
import { mapAnnouncementsResponseToSection } from "../adapters/announcements-response.adapter";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { businessAnnouncementsSchema } from "../../../schemas/business-announcements.schema";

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

export function useCompanyAnnouncements(companyId: number, enabled: boolean = true) {
  const queryClient = useQueryClient();
  const [announcementSection, setAnnouncementSection] =
    useState<BusinessProfileAnnouncementSection | null>(null);

  const {
    data: response,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.companyAnnouncements(companyId),
    queryFn: () => getAnnouncementsData(companyId),
    enabled: companyId > 0 && enabled,
  });

  useEffect(() => {
    if (!enabled || companyId <= 0) {
      setAnnouncementSection(null);
      return;
    }
    if (response?.data) {
      setAnnouncementSection(mapAnnouncementsResponseToSection(response.data));
    }
  }, [response, companyId, enabled]);

  useEffect(() => {
    if (enabled && companyId > 0 && isQueryError) {
      toast.error("No se pudo cargar los comunicados.");
    }
  }, [companyId, isQueryError, enabled]);

  const updateAnnouncementSection = useCallback(
    (patch: Partial<BusinessProfileAnnouncementSection>) => {
      setAnnouncementSection((prev) =>
        prev ? { ...prev, ...patch } : null
      );
    },
    []
  );

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-company-announcements", companyId],
    mutationFn: (section: BusinessProfileAnnouncementSection) =>
      saveAnnouncementsData(companyId, section),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.companyAnnouncements(companyId),
      });
      toast.success("¡Comunicados guardados exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving company announcements:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar los comunicados."
      );
    },
  });

  const saveAnnouncements = useCallback(() => {
    if (!announcementSection) return;
    try {
      businessAnnouncementsSchema.validateSync(announcementSection, {
        abortEarly: false,
      });
    } catch (err) {
      const msg = getFirstValidationMessage(err);
      toast.warning(msg ?? "Complete los campos obligatorios en Comunicados.");
      return;
    }
    saveMutation.mutate(announcementSection);
  }, [announcementSection, saveMutation]);

  return {
    announcementSection,
    updateAnnouncementSection,
    saveAnnouncements,
    isLoading: isQueryLoading,
    isSaving: saveMutation.isPending,
  };
}
