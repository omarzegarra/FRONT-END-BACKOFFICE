import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import {
  IReportClientsRequest,
  IReportClientsResponse,
} from "../interface/report-clients.interface";
import { IListAuthorizedResponse } from "modules/customer-registration/interface/response/list-authorized-response.interface";

export const getReportClients = (
  page: number,
  size: number,
  filtros: IReportClientsRequest
): Promise<BaseResponse<IReportClientsResponse>> => {
  return httpClient("reporte-clientes/listar", {
    method: "get",
    params: {
      page: page - 1,
      size,
      sort: "codigoCliente,desc",
      ...filtros,
    },
  });
};

export const exportReportClients = (
  params: IReportClientsRequest
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient("reporte-clientes/exportar-excel", {
    method: "post",
    params,
    expectedType: "Blob",
  });
};

export const getListAuthorizedReport = (
  company: string
): Promise<BaseResponse<IListAuthorizedResponse[]>> => {
  return httpClient(`cliente/listar-funcionarios/${company}`, {
    method: "get",
  });
};
