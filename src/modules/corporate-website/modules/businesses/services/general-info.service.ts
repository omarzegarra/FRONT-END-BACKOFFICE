import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  ApiGeneralInfoResponse,
  ApiGeneralInfoData,
} from "../types/general-info-api.types";
import { mapGeneralInfoResponseToSection } from "../adapters/general-info-response.adapter";
import { mapSectionToGeneralInfoRequest } from "../adapters/general-info-request.adapter";
import type { BusinessProfileGeneralInfo } from "../interfaces/BusinessProfile";

const GENERAL_INFO_PATH = "grupocoril-companies";

export const getGeneralInfoData = async (
  companyId: number,
): Promise<BusinessProfileGeneralInfo> => {
  const response = await httpClient<ApiGeneralInfoResponse>(
    `${GENERAL_INFO_PATH}/${companyId}`,
    { method: "get" },
  );
  const apiData: ApiGeneralInfoData | null | undefined = response?.data ?? null;
  return mapGeneralInfoResponseToSection(apiData);
};

export const saveGeneralInfoData = async (
  companyId: number,
  section: BusinessProfileGeneralInfo,
): Promise<void> => {
  const payload = mapSectionToGeneralInfoRequest(section, companyId);
  await httpClient(`${GENERAL_INFO_PATH}/${companyId}`, {
    method: "post",
    body: payload,
  });
};
