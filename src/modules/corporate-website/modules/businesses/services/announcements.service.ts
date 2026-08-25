import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  ApiAnnouncementsResponse,
  ApiAnnouncementsUpsertPayload,
} from "../types/announcements-api.types";
import { mapSectionToAnnouncementsRequest } from "../adapters/announcements-request.adapter";
import type { BusinessProfileAnnouncementSection } from "../interfaces/BusinessProfile";

const ANNOUNCEMENTS_ALL_PATH = "grupocoril-companies/all";
const ANNOUNCEMENTS_UPSERT_PATH = "grupocoril-companies/upsert-bulk";
const ANNOUNCEMENTS_DELETE_PATH = "grupocoril-companies";

export const getAnnouncementsData = async (
  companyId: number
): Promise<ApiAnnouncementsResponse> => {
  return httpClient<ApiAnnouncementsResponse>(
    `${ANNOUNCEMENTS_ALL_PATH}/${companyId}`,
    { method: "get" }
  );
};

export const saveAnnouncementsData = async (
  companyId: number,
  section: BusinessProfileAnnouncementSection
): Promise<void> => {
  const payload: ApiAnnouncementsUpsertPayload =
    mapSectionToAnnouncementsRequest(section, companyId);
  await httpClient(ANNOUNCEMENTS_UPSERT_PATH, {
    method: "post",
    body: payload,
  });
};

export const deleteAnnouncementById = async (
  comunicadoId: number
): Promise<void> => {
  await httpClient(`${ANNOUNCEMENTS_DELETE_PATH}/${comunicadoId}`, {
    method: "delete",
  });
};
