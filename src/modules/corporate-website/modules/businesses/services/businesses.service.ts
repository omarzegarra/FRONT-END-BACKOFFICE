import httpClient from "@global/providers/HttpProvider/http.service";
import { mapSegempItemsToBusinesses } from "../adapters/response.adapter";
import type { Business } from "../interfaces/Business";
import type { ApiSegempResponse } from "../types/businesses-api.types";

const SEGEMP_PATH = "segemp";

export const getBusinesses = async (): Promise<Business[]> => {
  try {
    const response = await httpClient<ApiSegempResponse>(SEGEMP_PATH, {
      method: "get",
    });

    if (response.status !== "SUCCESS" || !response.data?.items) {
      return [];
    }

    const internalItems = response.data.items.filter(
      (item) => !item.flgTipo || item.flgTipo === "I",
    );

    return mapSegempItemsToBusinesses(internalItems);
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const updateBusinessStatus = async (
  companyId: number,
  isPublicado: boolean
): Promise<void> => {
  await httpClient(`${SEGEMP_PATH}/${companyId}/publicado`, {
    method: "put",
    body: { isPublicado },
  });
};
