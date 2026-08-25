import type { AddNewsFormValues } from "../interfaces/AddNewsForm";
import type {
  NewsCreateUpdateRequest,
  NewsCreateUpdatePayload,
  BackendDateArray,
} from "../types/news-api.types";
import { NEWS_COMPANY_ID, NEWS_COMPANY_TO_BACKEND } from "../constants";

function nowAsIsoString(): string {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  const h = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}T${h}:${min}:00`;
}

/**
 * Backend serializes LocalDateTime as an ISO string (Jackson
 * WRITE_DATES_AS_TIMESTAMPS is disabled), not as a [y,m,d,h,min] array.
 * Accepts the array shape defensively in case that ever changes.
 */
export function normalizeFechaPublicacion(
  existing?: BackendDateArray | string | null,
): string {
  if (typeof existing === "string" && existing.length >= 16) {
    return existing.substring(0, 19);
  }
  if (Array.isArray(existing) && existing.length >= 5) {
    const [year, month, day, hour, minute] = existing;
    const m = String(month).padStart(2, "0");
    const d = String(day).padStart(2, "0");
    const h = String(hour).padStart(2, "0");
    const min = String(minute).padStart(2, "0");
    return `${year}-${m}-${d}T${h}:${min}:00`;
  }
  return nowAsIsoString();
}

export function formValuesToNewsRequest(
  values: AddNewsFormValues,
  existingFechaPublicacion?: BackendDateArray | string | null,
): NewsCreateUpdateRequest {
  const fechaPublicacion = normalizeFechaPublicacion(existingFechaPublicacion);

  const empresa = NEWS_COMPANY_TO_BACKEND[values.company] ?? values.company;
  const empresaId =
    values.company && values.company in NEWS_COMPANY_ID
      ? NEWS_COMPANY_ID[values.company as keyof typeof NEWS_COMPANY_ID]
      : null;

  const payload: NewsCreateUpdatePayload = {
    titulo: values.title,
    categoria: values.category ?? "",
    fechaPublicacion,
    publicado: values.isPublished,
    contenidoArticulo: values.content ?? "",
    imagen: values.image?.trim() || null,
  };

  if (empresaId !== null && empresaId !== undefined) {
    payload.empresaId = empresaId;
  } else if (empresa) {
    payload.empresa = empresa;
  }

  return { data: payload };
}
