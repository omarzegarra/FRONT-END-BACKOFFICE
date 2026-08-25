import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  ApiCompanyAboutResponse,
  ApiCompanyAboutData,
} from "../types/company-about-api.types";

import type { BusinessProfileAboutSection } from "../interfaces/BusinessProfile";
import { mapCompanyAboutToSection } from "../adapters/company-about-response.adapter";
import { mapSectionToCompanyAboutRequest } from "../adapters/company-about-request.adapter";

const COMPANY_ABOUT_PATH_GET = "company-about/company";
const COMPANY_ABOUT_PATH_POST = "company-about";

export const getCompanyAboutData = async (
  companyId: number,
): Promise<BusinessProfileAboutSection> => {
  const response = await httpClient<ApiCompanyAboutResponse>(
    `${COMPANY_ABOUT_PATH_GET}/${companyId}`,
    { method: "get" },
  );
  const apiData: ApiCompanyAboutData | null | undefined =
    response?.data?.data ?? null;
  return mapCompanyAboutToSection(apiData);
};

export const saveCompanyAboutData = async (
  companyId: number,
  section: BusinessProfileAboutSection,
): Promise<void> => {
  const payload = mapSectionToCompanyAboutRequest(section);
  console.log("payload", payload);
  await httpClient(`${COMPANY_ABOUT_PATH_POST}`, {
    method: "post",
    body: { companyId, data: payload },
  });
};
