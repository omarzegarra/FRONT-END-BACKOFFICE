import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  ApiFormsSettingsCombinedResponse,
  ApiFormsSettingsResponse,
  ApiWorkWithUsSettingsResponse,
  ApiGrupoCorilSettingsResponse,
} from "../types/forms-settings-api.types";
import type { ConfigurationSectionFormValues } from "../interfaces/ConfigurationForm";
import {
  mapContactFormsSettingsFormToRequest,
  mapWorkWithUsFormToRequest,
  mapCorilFormToRequest,
} from "../adapters/forms-settings-request.adapter";

const FORMS_SETTINGS_PATH = "forms-settings";
const WORK_WITH_US_PATH = `${FORMS_SETTINGS_PATH}/work-with-us`;
const CORIL_FORM_PATH = "forms-setting/grupo-coril";

export const getFormsSettings = async (
  companyId: number,
): Promise<ApiFormsSettingsCombinedResponse> => {
  const [contact, workWithUs, coril] = await Promise.all([
    httpClient<ApiFormsSettingsResponse>(
      `${FORMS_SETTINGS_PATH}?companyId=${companyId}`,
      { method: "get" },
    ),
    httpClient<ApiWorkWithUsSettingsResponse>(WORK_WITH_US_PATH, {
      method: "get",
    }),
    httpClient<ApiGrupoCorilSettingsResponse>(CORIL_FORM_PATH, {
      method: "get",
    }),
  ]);

  return {
    contact,
    workWithUs,
    coril,
  };
};

export const saveFormsSettings = async (
  form: ConfigurationSectionFormValues,
): Promise<void> => {
  const contactBody = mapContactFormsSettingsFormToRequest(form);
  await httpClient(FORMS_SETTINGS_PATH, {
    method: "post",
    body: contactBody,
  });

  const workBody = mapWorkWithUsFormToRequest(form);
  await httpClient(WORK_WITH_US_PATH, {
    method: "post",
    body: workBody,
  });

  const corilBody = mapCorilFormToRequest(form);
  await httpClient(CORIL_FORM_PATH, {
    method: "post",
    body: corilBody,
  });
};
