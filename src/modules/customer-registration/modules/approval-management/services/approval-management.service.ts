import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ILoteDetailListResponse,
  IPendingIndividualListResponse,
  IPendingLoteListResponse,
  IPermissionBody,
  IResolveApprovalBody,
  IResolveApprovalResponse,
  IUrlParamsApproval,
} from "../interfaces/approval-management.interface";

export const getPendingIndividualList = (
  params: IUrlParamsApproval,
  perm: IPermissionBody,
): Promise<BaseResponse<IPendingIndividualListResponse>> => {
  const queryParams: Record<string, any> = { ...perm };
  if (params.empresaId) queryParams.empresa_id = params.empresaId;
  if (params.page) queryParams.page = params.page;
  if (params.size) queryParams.page_size = params.size;

  const queryString = new URLSearchParams(queryParams).toString();
  return httpClient(`vinculados/solicitudes/individuales?${queryString}`, { method: "get" });
};

export const getPendingEliminacionList = (
  params: IUrlParamsApproval,
  perm: IPermissionBody,
): Promise<BaseResponse<IPendingIndividualListResponse>> => {
  const queryParams: Record<string, any> = { ...perm };
  if (params.empresaId) queryParams.empresa_id = params.empresaId;
  if (params.page) queryParams.page = params.page;
  if (params.size) queryParams.page_size = params.size;

  const queryString = new URLSearchParams(queryParams).toString();
  return httpClient(`vinculados/solicitudes/eliminaciones?${queryString}`, { method: "get" });
};

export const getPendingLotesList = (
  params: IUrlParamsApproval,
  perm: IPermissionBody,
): Promise<BaseResponse<IPendingLoteListResponse>> => {
  const queryParams: Record<string, any> = { ...perm };
  if (params.empresaId) queryParams.empresa_id = params.empresaId;
  if (params.page) queryParams.page = params.page;
  if (params.size) queryParams.page_size = params.size;

  const queryString = new URLSearchParams(queryParams).toString();
  return httpClient(`vinculados/solicitudes/lotes?${queryString}`, { method: "get" });
};

export const getLoteDetail = (
  idLote: number,
  page: number,
  size: number,
): Promise<BaseResponse<ILoteDetailListResponse>> => {
  const queryString = new URLSearchParams({
    page: String(page),
    page_size: String(size),
  }).toString();
  return httpClient(`vinculados/solicitudes/lotes/${idLote}/detalle?${queryString}`, { method: "get" });
};

export const resolveApproval = (
  body: IResolveApprovalBody,
): Promise<BaseResponse<IResolveApprovalResponse>> => {
  return httpClient(`vinculados/solicitudes/resolver`, { method: "post", body });
};
