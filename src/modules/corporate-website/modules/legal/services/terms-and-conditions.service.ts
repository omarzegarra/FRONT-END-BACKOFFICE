import httpClient from "@global/providers/HttpProvider/http.service";
import type { ApiTermsAndConditionsResponse } from "../types/terms-and-conditions-api.types";
import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import { mapTermsAndConditionsFormToRequest } from "../adapters/terms-and-conditions-request.adapter";

const TERMS_AND_CONDITIONS_BASE = "terms-and-conditions";

/**
 * GET términos y condiciones activos.
 */
export const getActiveTermsAndConditions =
  async (): Promise<ApiTermsAndConditionsResponse> => {
    return httpClient<ApiTermsAndConditionsResponse>(
      `${TERMS_AND_CONDITIONS_BASE}`,
      { method: "get" },
    );
  };

/**
 * Actualiza términos y condiciones (POST). Envía { title, subtitle, content }.
 */
export const saveTermsAndConditions = async (
  form: Pick<LegalSectionFormValues, "title" | "subtitle" | "content">,
): Promise<void> => {
  const body = mapTermsAndConditionsFormToRequest(form);
  await httpClient(`${TERMS_AND_CONDITIONS_BASE}`, {
    method: "post",
    body,
  });
};
