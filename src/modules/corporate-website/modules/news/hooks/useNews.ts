"use client";

import { useRouter } from "next/navigation";
import { useState, useCallback, useMemo } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { News, NewsFilters } from "../interfaces/News";
import {
  NEWS_DEFAULT_PAGE_SIZE,
  NEWS_COMPANY_FILTER_ALL,
  NEWS_COMPANY_ID,
  NEWS_COMPANY_TO_BACKEND,
} from "../constants";
import { corporateWebsiteQueryKeys } from "../../../constants/query-keys";
import {
  getNewsPage,
  deleteNews,
  getNewsById,
  updateNews,
} from "../services/news.service";
import type { BackendNewsItem, NewsCreateUpdatePayload } from "../types/news-api.types";
import { toast } from "react-toastify";
import { mapNewsPageToNewsList } from "../adapters/news-response.adapter";
import { normalizeFechaPublicacion } from "../adapters/news-request.adapter";

const NEWS_ADD_PATH = "/intranet/corporate-website/news/add";

const initialFilters: NewsFilters = {
  search: "",
  company: NEWS_COMPANY_FILTER_ALL,
};

export function useNews(enabled: boolean = true) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState<NewsFilters>(initialFilters);
  const [appliedFilters, setAppliedFilters] =
    useState<NewsFilters>(initialFilters);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(NEWS_DEFAULT_PAGE_SIZE);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const newsQuery = useQuery({
    queryKey: corporateWebsiteQueryKeys.news(
      appliedFilters.search ?? "",
      appliedFilters.company ?? NEWS_COMPANY_FILTER_ALL,
      page,
      pageSize,
    ),
    queryFn: () =>
      getNewsPage({
        page: page - 1,
        size: pageSize,
        titulo: appliedFilters.search?.trim() || undefined,
        empresaId:
          appliedFilters.company &&
          appliedFilters.company !== NEWS_COMPANY_FILTER_ALL &&
          appliedFilters.company in NEWS_COMPANY_ID
            ? NEWS_COMPANY_ID[appliedFilters.company as keyof typeof NEWS_COMPANY_ID]
            : undefined,
      }),
    staleTime: 60_000,
    enabled,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNews(id),
    onSuccess: () => {
      invalidateNewsList();
      toast.success("Noticia eliminada correctamente.");
    },
    onError: () => {
      toast.error("No se pudo eliminar la noticia.");
    },
  });

  const togglePublishedMutation = useMutation({
    mutationFn: async ({ id, published }: { id: string; published: boolean }) => {
      const raw = (await getNewsById(id)) as any;
      let item: BackendNewsItem | undefined;

      if (raw && typeof raw === "object") {
        if (raw.data && typeof raw.data === "object" && "id" in raw.data) {
          item = raw.data as BackendNewsItem;
        } else if (
          raw.data &&
          typeof raw.data === "object" &&
          raw.data.data &&
          "id" in raw.data.data
        ) {
          item = raw.data.data as BackendNewsItem;
        } else if ("id" in raw) {
          item = raw as BackendNewsItem;
        }
      }

      if (!item) throw new Error("Could not find news item data");

      const empresa = NEWS_COMPANY_TO_BACKEND[item.empresa] ?? item.empresa;
      const empresaId =
        item.empresaId ??
        (item.empresa && item.empresa in NEWS_COMPANY_ID
          ? NEWS_COMPANY_ID[item.empresa as keyof typeof NEWS_COMPANY_ID]
          : undefined);
      const body = {
        data: {
          titulo: item.titulo,
          categoria: item.categoria,
          fechaPublicacion: normalizeFechaPublicacion(item.fechaPublicacion),
          publicado: published,
          contenidoArticulo: item.contenidoArticulo,
          imagen: item.imagen,
        } as NewsCreateUpdatePayload,
      };

      if (empresaId !== null && empresaId !== undefined) {
        body.data.empresaId = empresaId;
      } else if (empresa) {
        body.data.empresa = empresa;
      }

      return updateNews(id, body);
    },
    onSuccess: () => {
      invalidateNewsList();
      toast.success("Estado de publicación actualizado.");
    },
    onError: () => {
      toast.error("No se pudo actualizar el estado.");
    },
  });

  const { newsList, totalElements, totalPages } = useMemo(
    () => mapNewsPageToNewsList(newsQuery.data ?? null),
    [newsQuery.data],
  );

  const totalEntries = totalElements;
  const isLoading = newsQuery.isFetching;

  const handleFilterChange = useCallback((newFilters: NewsFilters) => {
    setFilters(newFilters);
  }, []);

  const handleSearch = useCallback(() => {
    setAppliedFilters(filters);
    setPage(1);
  }, [filters]);

  const handleClearFilters = useCallback(() => {
    setFilters(initialFilters);
    setAppliedFilters(initialFilters);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    setPage((prev) => Math.max(1, newPage));
  }, []);

  const handlePageSizeChange = useCallback((newPageSize: number) => {
    setPageSize(newPageSize);
    setPage(1);
  }, []);

  const invalidateNewsList = useCallback(() => {
    queryClient.invalidateQueries({
      queryKey: corporateWebsiteQueryKeys.news(
        appliedFilters.search ?? "",
        appliedFilters.company ?? NEWS_COMPANY_FILTER_ALL,
        page,
        pageSize,
      ),
    });
  }, [queryClient, appliedFilters.search, appliedFilters.company, page, pageSize]);

  const handleTogglePublished = useCallback(
    (id: string, published: boolean) => {
      togglePublishedMutation.mutate({ id, published });
    },
    [togglePublishedMutation],
  );

  const handleEdit = useCallback(
    (news: News) => {
      router.push(`/intranet/corporate-website/news/edit/${news.id}`);
    },
    [router],
  );

  const handleDelete = useCallback((id: string) => {
    setPendingDeleteId(id);
    setConfirmDeleteOpen(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (pendingDeleteId) {
      deleteMutation.mutate(pendingDeleteId);
    }
    setConfirmDeleteOpen(false);
    setPendingDeleteId(null);
  }, [deleteMutation, pendingDeleteId]);

  const handleCloseConfirmDelete = useCallback(() => {
    setConfirmDeleteOpen(false);
    setPendingDeleteId(null);
  }, []);

  const handleAddNew = useCallback(() => {
    router.push(NEWS_ADD_PATH);
  }, [router]);

  return {
    newsList,
    totalEntries,
    totalPages: Math.max(1, totalPages),
    page,
    pageSize,
    filters,
    isLoading,
    handleFilterChange,
    handleClearFilters,
    handleSearch,
    handlePageChange,
    handlePageSizeChange,
    handleTogglePublished,
    handleEdit,
    handleDelete,
    handleConfirmDelete,
    handleCloseConfirmDelete,
    handleAddNew,
    invalidateNewsList,
    confirmDeleteOpen,
  };
}
