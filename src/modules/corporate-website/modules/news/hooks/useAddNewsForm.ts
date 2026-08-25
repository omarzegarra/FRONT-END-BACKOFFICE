"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm, type Resolver } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import type { AddNewsFormValues } from "../interfaces/AddNewsForm";
import type { BackendNewsItem } from "../types/news-api.types";
import { addNewsSchema } from "../../../schemas/add-news.schema";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import { getNewsById, createNews, updateNews } from "../services/news.service";
import { backendNewsToFormValues } from "../adapters/news-response.adapter";
import { formValuesToNewsRequest } from "../adapters/news-request.adapter";

function getFirstValidationMessage(errors: unknown): string | null {
  if (errors == null || typeof errors !== "object") return null;
  const obj = errors as Record<string, unknown>;
  if (typeof obj.message === "string") return obj.message;
  for (const key of Object.keys(obj)) {
    const msg = getFirstValidationMessage(obj[key]);
    if (msg) return msg;
  }
  return null;
}

const DEFAULT_VALUES: AddNewsFormValues = {
  title: "",
  company: "",
  category: "",
  isPublished: false,
  content: "",
  image: null,
};

export function useAddNewsForm(editId?: string | null) {
  const router = useRouter();
  const queryClient = useQueryClient();

  const newsDetailQuery = useQuery({
    queryKey: corporateWebsiteQueryKeys.newsDetail(editId ?? ""),
    queryFn: () => getNewsById(editId!),
    enabled: !!editId,
  });

  const methods = useForm<AddNewsFormValues>({
    resolver: yupResolver(addNewsSchema) as Resolver<AddNewsFormValues>,
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (!newsDetailQuery.data) return;

    const raw = newsDetailQuery.data as any;
    let backend: BackendNewsItem | undefined;

    if (raw && typeof raw === "object") {
      if (raw.data && typeof raw.data === "object" && "id" in raw.data) {
        backend = raw.data as BackendNewsItem;
      } else if (
        raw.data &&
        typeof raw.data === "object" &&
        raw.data.data &&
        "id" in raw.data.data
      ) {
        backend = raw.data.data as BackendNewsItem;
      } else if ("id" in raw) {
        backend = raw as BackendNewsItem;
      }
    }

    if (backend && backend.id) {
      methods.reset(backendNewsToFormValues(backend));
    }
  }, [newsDetailQuery.data, methods]);

  const createMutation = useMutation({
    mutationFn: createNews,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["corporate-website", "news"],
      });
      toast.success("Noticia creada correctamente.");
      router.push("/intranet/corporate-website/news");
    },
    onError: () => {
      toast.error("No se pudo crear la noticia. Intente de nuevo.");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: string;
      body: Parameters<typeof updateNews>[1];
    }) => updateNews(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["corporate-website", "news"],
      });
      toast.success("Noticia actualizada correctamente.");
      router.push("/intranet/corporate-website/news");
    },
    onError: () => {
      toast.error("No se pudo actualizar la noticia. Intente de nuevo.");
    },
  });

  const onValidationError = (errors: unknown) => {
    if (process.env.NODE_ENV === "development") {
      console.error("Validation Errors:", errors);
    }
    const firstMessage = getFirstValidationMessage(errors);
    toast.warning(
      firstMessage ||
        "Complete los campos requeridos antes de guardar. Revise los datos del formulario.",
    );
  };

  const onSubmit = methods.handleSubmit(
    (data: AddNewsFormValues) => {
      const raw = newsDetailQuery.data as
        | { data?: BackendNewsItem }
        | BackendNewsItem
        | undefined;
      const existingBackend =
        raw && typeof raw === "object" && "data" in raw
          ? (raw as { data?: BackendNewsItem }).data
          : (raw as BackendNewsItem | undefined);
      const body = formValuesToNewsRequest(
        data,
        existingBackend?.fechaPublicacion ?? null,
      );

      if (editId) {
        updateMutation.mutate({ id: editId, body });
      } else {
        createMutation.mutate(body);
      }
    },
    onValidationError,
  );

  const isLoading =
    createMutation.isPending ||
    updateMutation.isPending ||
    (!!editId && newsDetailQuery.isLoading);

  return {
    methods,
    onSubmit,
    isLoading,
    isEditMode: !!editId,
  };
}
