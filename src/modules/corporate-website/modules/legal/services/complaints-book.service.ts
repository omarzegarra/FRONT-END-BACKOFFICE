import httpClient from "@global/providers/HttpProvider/http.service";
import type { ApiComplaintsBookResponse } from "../types/complaints-book-api.types";
import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import { mapComplaintsBookFormToRequest } from "../adapters/complaints-book-request.adapter";

const COMPLAINTS_BOOK_BASE = "complaints-book";

/**
 * GET libro de reclamaciones.
 */
export const getActiveComplaintsBook =
  async (): Promise<ApiComplaintsBookResponse> => {
    return httpClient<ApiComplaintsBookResponse>(`${COMPLAINTS_BOOK_BASE}`, {
      method: "get",
    });
  };

/**
 * Actualiza el libro de reclamaciones (POST).
 */
export const saveComplaintsBook = async (
  form: Pick<
    LegalSectionFormValues,
    | "title"
    | "description"
    | "note"
    | "buttonText"
    | "buttonUrl"
    | "confirmationTitle"
    | "confirmationText"
    | "destinationEmail"
  >,
): Promise<void> => {
  const body = mapComplaintsBookFormToRequest(form);
  await httpClient(`${COMPLAINTS_BOOK_BASE}`, {
    method: "post",
    body,
  });
};
