"use client";

import { useState, useCallback, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { BusinessProfileGeneralInfo } from "../interfaces/BusinessProfile";
import {
  getGeneralInfoData,
  saveGeneralInfoData,
} from "../services/general-info.service";
import { getBusinesses } from "../services/businesses.service";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { getBusinessGeneralInfoSchema } from "../../../schemas/business-general-info.schema";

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

export function useCompanyGeneralInfo(
  companyId: number,
  enabled: boolean = true,
  companyAbbreviation?: string,
) {
  const queryClient = useQueryClient();
  const [generalInfo, setGeneralInfo] =
    useState<BusinessProfileGeneralInfo | null>(null);

  const {
    data: sectionData,
    isLoading: isQueryLoading,
    isError: isQueryError,
  } = useQuery({
    queryKey: corporateWebsiteQueryKeys.companyGeneralInfo(companyId),
    queryFn: () => getGeneralInfoData(companyId),
    enabled: companyId > 0 && enabled,
  });

  useEffect(() => {
    if (!enabled || companyId <= 0) {
      setGeneralInfo(null);
      return;
    }
    if (sectionData) {
      setGeneralInfo(sectionData);
    }
  }, [sectionData, companyId, enabled]);

  useEffect(() => {
    if (enabled && companyId > 0 && isQueryError) {
      toast.error("No se pudo cargar la información general.");
    }
  }, [companyId, isQueryError, enabled]);

  const updateGeneralInfo = useCallback(
    (patch: Partial<BusinessProfileGeneralInfo>) => {
      setGeneralInfo((prev) => (prev ? { ...prev, ...patch } : null));
    },
    [],
  );

  const saveMutation = useMutation({
    mutationKey: ["corporate-website", "save-company-general-info", companyId],
    mutationFn: (section: BusinessProfileGeneralInfo) =>
      saveGeneralInfoData(companyId, section),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.companyGeneralInfo(companyId),
      });
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.businesses,
      });
      toast.success("¡Información general guardada exitosamente!");
    },
    onError: (error: unknown) => {
      if (process.env.NODE_ENV === "development") {
        console.error("Error saving company general info:", error);
      }
      toast.error(
        error && typeof error === "object" && "message" in error
          ? String((error as { message: unknown }).message)
          : "Hubo un error al guardar la información general.",
      );
    },
  });

  const { data: businesses = [] } = useQuery({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
    enabled,
  });

  const saveGeneralInfo = useCallback(async () => {
    if (!generalInfo) return;
    const schema = getBusinessGeneralInfoSchema(companyAbbreviation);
    try {
      schema.validateSync(generalInfo, { abortEarly: false });
    } catch (err) {
      const msg = getFirstValidationMessage(err);
      toast.warning(msg ?? "Complete los campos obligatorios.");
      return;
    }

    const newOrder = generalInfo.sortOrder;
    const oldOrder = sectionData?.sortOrder ?? 0;

    if (newOrder !== oldOrder) {
      const occupant = businesses.find(
        (b) => b.order === newOrder && b.id !== companyId,
      );

      if (occupant) {
        try {
          const occupantFullData = await getGeneralInfoData(occupant.id);

          const tempOccupantData = { ...occupantFullData, sortOrder: 999 };
          await saveGeneralInfoData(occupant.id, tempOccupantData);

          await saveGeneralInfoData(companyId, generalInfo);

          const finalOccupantData = {
            ...occupantFullData,
            sortOrder: oldOrder,
          };
          await saveGeneralInfoData(occupant.id, finalOccupantData);

          queryClient.invalidateQueries({
            queryKey: corporateWebsiteQueryKeys.companyGeneralInfo(companyId),
          });
          queryClient.invalidateQueries({
            queryKey: corporateWebsiteQueryKeys.businesses,
          });

          toast.success(
            "¡Orden actualizado e intercambio realizado con éxito!",
          );
          return;
        } catch (err) {
          console.error("Error en el Safe Swap:", err);
          toast.error(
            `Error crítico al reorganizar empresas. Intente de nuevo.`,
          );
          return;
        }
      }
    }

    saveMutation.mutate(generalInfo);
  }, [
    generalInfo,
    saveMutation,
    companyAbbreviation,
    sectionData,
    businesses,
    companyId,
    queryClient,
  ]);

  return {
    generalInfo,
    updateGeneralInfo,
    saveGeneralInfo,
    isLoading: isQueryLoading,
    isSaving: saveMutation.isPending,
  };
}
