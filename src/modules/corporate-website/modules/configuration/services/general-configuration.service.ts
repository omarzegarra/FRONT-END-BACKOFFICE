import httpClient from "@global/providers/HttpProvider/http.service";
import type { ApiGeneralConfigurationResponse } from "../types/general-configuration-api.types";
import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import { mapGeneralConfigurationFormToRequest } from "../adapters/general-configuration-request.adapter";

const GENERAL_SETTINGS_BASE = "general-site-settings";

/**
 * GET configuración general.
 */
export const getGeneralConfiguration =
  async (): Promise<ApiGeneralConfigurationResponse> => {
    return httpClient<ApiGeneralConfigurationResponse>(
      `${GENERAL_SETTINGS_BASE}`,
      {
        method: "get",
      },
    );
  };

/**
 * Actualiza la configuración general (POST).
 */
export const saveGeneralConfiguration = async (
  form: ConfigurationSectionFormValues,
): Promise<void> => {
  const body = mapGeneralConfigurationFormToRequest(form);
  await httpClient(`${GENERAL_SETTINGS_BASE}`, {
    method: "post",
    body,
  });
};
