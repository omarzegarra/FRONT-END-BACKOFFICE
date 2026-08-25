import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  ApiTransparencyResponse,
  ApiTransparencyPeriodicFile,
  ApiTransparencyPeriodicFileListResponse,
  ApiTransparencyPeriodicFileResponse,
} from "../types/transparency-api.types";
import { mapSectionToTransparencyRequest } from "../adapters/transparency-request.adapter";
import type { BusinessProfileTransparencySection } from "../interfaces/BusinessProfile";

const TRANSPARENCY_BASE_PATH = "grupocoril-companies/transparency";

export const getTransparencyData = async (
  companyId: number,
): Promise<ApiTransparencyResponse> => {
  return httpClient<ApiTransparencyResponse>(
    `${TRANSPARENCY_BASE_PATH}/${companyId}`,
    { method: "get" },
  );
};

export const saveTransparencyData = async (
  companyId: number,
  section: BusinessProfileTransparencySection,
): Promise<void> => {
  const payload = mapSectionToTransparencyRequest(section);
  await httpClient(`${TRANSPARENCY_BASE_PATH}/${companyId}`, {
    method: "post",
    body: payload,
  });
};

export const deleteTransparencyDocument = async (
  companyId: number,
  documentId: number,
): Promise<void> => {
  await httpClient(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/documents/${documentId}`,
    { method: "delete" },
  );
};

export const deleteTransparencyCategory = async (
  companyId: number,
  categoryId: number,
): Promise<void> => {
  await httpClient(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/categories/${categoryId}`,
    { method: "delete" },
  );
};

export const getTransparencyPeriodicFiles = async (
  companyId: number,
): Promise<ApiTransparencyPeriodicFile[]> => {
  const response = await httpClient<ApiTransparencyPeriodicFileListResponse>(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/periodic-files`,
    { method: "get" },
  );
  return response.data.items;
};

export const createTransparencyPeriodicFile = async (
  companyId: number,
  data: { title: string; periodo: string; filePath: string },
): Promise<ApiTransparencyPeriodicFile> => {
  const response = await httpClient<ApiTransparencyPeriodicFileResponse>(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/periodic-files`,
    { method: "post", body: data },
  );
  return response.data;
};

export const updateTransparencyPeriodicFile = async (
  companyId: number,
  id: number,
  data: { title: string; periodo: string; filePath: string },
): Promise<void> => {
  await httpClient(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/periodic-files/${id}`,
    { method: "put", body: data },
  );
};

export const deleteTransparencyPeriodicFile = async (
  companyId: number,
  id: number,
): Promise<void> => {
  await httpClient(
    `${TRANSPARENCY_BASE_PATH}/${companyId}/periodic-files/${id}`,
    { method: "delete" },
  );
};
