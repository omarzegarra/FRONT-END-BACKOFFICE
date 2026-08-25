"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Business } from "../interfaces/Business";
import {
  getBusinesses,
  updateBusinessStatus,
} from "../services/businesses.service";
import { toBusinessSlug } from "../utils";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { toast } from "react-toastify";
import { getStableSlug } from "../utils/businessProfileTabs";

export const useBusinessesTable = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});

  const {
    data: businesses = [],
    isLoading,
    isError,
    error,
  } = useQuery<Business[]>({
    queryKey: corporateWebsiteQueryKeys.businesses,
    queryFn: getBusinesses,
    staleTime: 1000 * 30,
  });

  const togglePublishedMutation = useMutation({
    mutationFn: ({ id, isPublicado }: { id: number; isPublicado: boolean }) =>
      updateBusinessStatus(id, isPublicado),
    onMutate: async ({ id, isPublicado }) => {
      await queryClient.cancelQueries({
        queryKey: corporateWebsiteQueryKeys.businesses,
      });

      const previousBusinesses = queryClient.getQueryData<Business[]>(
        corporateWebsiteQueryKeys.businesses,
      );

      queryClient.setQueryData<Business[]>(
        corporateWebsiteQueryKeys.businesses,
        (old) =>
          old?.map((b) => (b.id === id ? { ...b, published: isPublicado } : b)),
      );

      return { previousBusinesses };
    },
    onError: (error, __, context) => {
      console.error(error);
      if (context?.previousBusinesses) {
        queryClient.setQueryData(
          corporateWebsiteQueryKeys.businesses,
          context.previousBusinesses,
        );
      }
      toast.error("No se pudo actualizar el estado de la empresa");
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: corporateWebsiteQueryKeys.businesses,
      });
    },
    onSuccess: () => {
      toast.success("Estado de empresa actualizado");
    },
  });

  const handleTogglePublished = (id: number) => {
    const business = businesses.find((b) => b.id === id);
    if (!business) return;

    togglePublishedMutation.mutate({
      id: business.id,
      isPublicado: !business.published,
    });
  };

  const handleEdit = (id: number, abbreviation: string) => {
    const slug = getStableSlug(id, abbreviation);
    router.push(`/intranet/corporate-website/businesses/${slug}`);
  };

  const setImageError = (id: number, hasError: boolean) => {
    setImageErrors((prev) => {
      if (hasError) return { ...prev, [id]: true };
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  return {
    businesses,
    imageErrors,
    isLoading,
    error: isError
      ? ((error as Error)?.message ?? "Error al cargar empresas")
      : null,
    onTogglePublished: handleTogglePublished,
    onEdit: handleEdit,
    setImageError,
  };
};
