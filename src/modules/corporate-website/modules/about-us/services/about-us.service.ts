import httpClient from "@global/providers/HttpProvider/http.service";
import { AboutUsSchemaType } from "../../../schemas/about-us.schema";
import { mapFormToRequest } from "../adapters/request.adapter";
import type { ApiAboutUsResponse } from "../types/about-us-api.types";

const ABOUT_US_BASE_PATH = "about-config";

export interface SaveAboutUsParams {
  data: AboutUsSchemaType;
  companyId?: number;
}

export const saveAboutUsData = async ({
  data,
  companyId,
}: SaveAboutUsParams): Promise<void> => {
  const payload = mapFormToRequest(data);
  const id = companyId ?? 6;

  await httpClient(ABOUT_US_BASE_PATH, {
    method: "post",
    body: {
      companyId: id,
      data: payload.data,
    },
  });
};

export const getAboutUsData = async (): Promise<ApiAboutUsResponse> => {
  return httpClient<ApiAboutUsResponse>(`${ABOUT_US_BASE_PATH}`, {
    method: "get",
  });
};
