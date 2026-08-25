import httpClient from "@global/providers/HttpProvider/http.service";
import type { ApiDataProtectionResponse } from "../types/data-protection-api.types";
import type { LegalSectionFormValues } from "../interfaces/LegalForm";
import { mapDataProtectionFormToRequest } from "../adapters/data-protection-request.adapter";

const DATA_PROTECTION_POLICIES_BASE = "data-protection-policies";

/**
 * GET política activa de protección de datos.
 */
export const getActiveDataProtectionPolicy =
  async (): Promise<ApiDataProtectionResponse> => {
    return httpClient<ApiDataProtectionResponse>(
      `${DATA_PROTECTION_POLICIES_BASE}/active`,
      { method: "get" },
    );
  };

/**
 * Actualiza la política activa (POST). Envía { title, content }.
 */
export const saveDataProtectionPolicy = async (
  form: Pick<LegalSectionFormValues, "title" | "content">,
): Promise<void> => {
  const body = mapDataProtectionFormToRequest(form);
  await httpClient(`${DATA_PROTECTION_POLICIES_BASE}`, {
    method: "post",
    body,
  });
};
