import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  BackendNewsItem,
  NewsCreateUpdateRequest,
  NewsPageResponse,
} from "../types/news-api.types";

const NEWS_BASE = "noticias";

interface GetNewsParams {
  page: number;
  size: number;
  titulo?: string;
  empresaId?: number;
}

export const getNewsPage = async (
  params: GetNewsParams,
): Promise<NewsPageResponse> => {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));

  if (params.titulo?.trim()) {
    searchParams.set("titulo", params.titulo.trim());
  }

  if (typeof params.empresaId === "number") {
    searchParams.set("empresaId", String(params.empresaId));
  }

  const query = searchParams.toString();
  return httpClient<NewsPageResponse>(`${NEWS_BASE}?${query}`, {
    method: "get",
  });
};

export const getNewsById = async (
  id: string | number,
): Promise<BackendNewsItem> => {
  return httpClient<BackendNewsItem>(`${NEWS_BASE}/${id}`, { method: "get" });
};

export const createNews = async (
  body: NewsCreateUpdateRequest,
): Promise<unknown> => {
  return httpClient<unknown>(NEWS_BASE, { method: "post", body });
};

export const updateNews = async (
  id: string | number,
  body: NewsCreateUpdateRequest,
): Promise<unknown> => {
  return httpClient<unknown>(`${NEWS_BASE}/${id}`, {
    method: "put",
    body,
  });
};

export const deleteNews = async (id: string | number): Promise<void> => {
  await httpClient<void>(`${NEWS_BASE}/${id}`, { method: "delete" });
};
