import httpClient from "@global/providers/HttpProvider/http.service";
import type { ApiTeamResponse } from "../types/team-api.types";
import { mapSectionToTeamRequest } from "../adapters/team-request.adapter";
import type { BusinessProfileTeamSection } from "../interfaces/BusinessProfile";

const TEAM_BASE_PATH = "grupocoril-companies/team";

export const getTeamData = async (
  companyId: number
): Promise<ApiTeamResponse> => {
  return httpClient<ApiTeamResponse>(`${TEAM_BASE_PATH}/${companyId}`, {
    method: "get",
  });
};

export const saveTeamData = async (
  companyId: number,
  section: BusinessProfileTeamSection
): Promise<void> => {
  const payload = mapSectionToTeamRequest(section);
  await httpClient(`${TEAM_BASE_PATH}/${companyId}`, {
    method: "post",
    body: payload,
  });
};
