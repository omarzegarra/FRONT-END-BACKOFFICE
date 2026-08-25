import httpClient from "@global/providers/HttpProvider/http.service";
import { HomeSchemaType } from "../../../schemas/home.schema";
import { mapFormToRequest } from "../adapters/request.adapter";
import type { ApiHomeResponse } from "../types/home-api.types";

const HOME_CONFIG_BASE_PATH = "home-config";

export const getHomeData = async (): Promise<ApiHomeResponse> => {
  return httpClient<ApiHomeResponse>(`${HOME_CONFIG_BASE_PATH}`, {
    method: "get",
  });
};

export const saveHomeData = async (data: HomeSchemaType): Promise<void> => {
  const payload = mapFormToRequest(data);
  await httpClient(`${HOME_CONFIG_BASE_PATH}`, {
    method: "post",
    body: payload,
  });
};
