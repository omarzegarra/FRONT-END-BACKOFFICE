import type { News } from "../interfaces/News";
import type { AddNewsFormValues } from "../interfaces/AddNewsForm";
import type {
  BackendNewsItem,
  BackendDateArray,
} from "../types/news-api.types";
import { NEWS_BACKEND_TO_COMPANY, NEWS_ID_TO_COMPANY } from "../constants";

function formatDateArrayToDisplay(
  value?: BackendDateArray | string | null,
): string {
  if (!value) return "";

  if (typeof value === "string") {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
    if (!match) return "";
    const [, year, month, day] = match;
    return `${day}/${month}/${year}`;
  }

  if (!Array.isArray(value) || value.length < 3) return "";
  const [year, month, day] = value;
  if (
    !Number.isFinite(year) ||
    !Number.isFinite(month) ||
    !Number.isFinite(day)
  ) {
    return "";
  }
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${d}/${m}/${year}`;
}

export function mapBackendNewsItemToNews(backend: Partial<BackendNewsItem>): News {
  return {
    id: String(backend.id ?? ""),
    title: backend.titulo ?? "",
    category: backend.categoria ?? "",
    company: backend.empresaId && NEWS_ID_TO_COMPANY[backend.empresaId] ? NEWS_ID_TO_COMPANY[backend.empresaId] : backend.empresa ?? "",
    publishDate: formatDateArrayToDisplay(backend.fechaPublicacion),
    isPublished: backend.publicado ?? false,
    content: backend.contenidoArticulo ?? "",
    image: backend.imagen ?? null,
  };
}

interface MappedNewsPageResult {
  newsList: News[];
  totalElements: number;
  totalPages: number;
}

export function mapNewsPageToNewsList(rawResponse: unknown): MappedNewsPageResult {
  const anyResp = (rawResponse ?? {}) as Record<string, unknown>;
  const rawData = anyResp.data ?? anyResp;
  const data = rawData as Record<string, unknown>;
  const content = Array.isArray(data?.content)
    ? data.content
    : Array.isArray(rawData)
      ? rawData
      : undefined;

  if (!content) {
    return { newsList: [], totalElements: 0, totalPages: 1 };
  }

  const newsList = content.map((item) =>
    mapBackendNewsItemToNews(item as Partial<BackendNewsItem>),
  );
  const totalElements =
    (typeof data.totalElements === "number" ? data.totalElements : undefined) ??
    newsList.length;
  const totalPages =
    (typeof data.totalPages === "number" ? data.totalPages : undefined) ?? 1;

  return { newsList, totalElements, totalPages };
}

export function backendNewsToFormValues(
  backend: Partial<BackendNewsItem>,
): AddNewsFormValues {
  return {
    title: backend.titulo ?? "",
    company:
      (backend.empresaId && NEWS_ID_TO_COMPANY[backend.empresaId]) ??
      NEWS_BACKEND_TO_COMPANY[backend.empresa ?? ""] ??
      backend.empresa ??
      "",
    category: backend.categoria ?? "",
    isPublished: backend.publicado ?? false,
    content: backend.contenidoArticulo ?? "",
    image: backend.imagen ?? null,
  };
}
