import httpClient from "@global/providers/HttpProvider/http.service";
import { IFacturaTraspaso } from "../interfaces/response/factura-traspaso.interface";

export interface ISearchInvoicesRequest {
  codigoCliente?: number;
  fechaDesde?: string;
  fechaHasta?: string;
  codObligado?: number;
  numCarta?: string;
  numValor?: string;
  idIsin?: string;
  estadoFacturaInterno?: string;
  observaciones?: string;
  page?: number;
  size?: number;
}

export const obtenerFacturasPorUsuario = (
  body: ISearchInvoicesRequest
): Promise<any> => {
  return httpClient("valor/invoices/search", {
    method: "post",
    body,
  });
};

export const obtenerEstadosProceso = (): Promise<any> => {
  return httpClient("valor/invoices/estados-proceso", {
    method: "get",
  });
};

export const exportInvoicesExcel = (
  body: ISearchInvoicesRequest
): Promise<Blob> => {
  return httpClient("valor/invoices/search/export", {
    method: "post",
    body,
    config: {
      responseType: "blob",
    },
  });
};

export interface IProcessInvoicesRequest {
  listInvoice: number[];
  approved: boolean;
}

export const processInvoices = (
  body: IProcessInvoicesRequest
): Promise<any> => {
  return httpClient("valor/invoices/process", {
    method: "post",
    body,
  });
};

export const checkProcessStatus = (
  processId: number
): Promise<any> => {
  return httpClient(`valor/invoices/process/${processId}`, {
    method: "get",
    params: {
      t: new Date().getTime(),
    },
  });
};

export const downloadInvoices = (
  processId: number
): Promise<Blob> => {
  return httpClient(`valor/invoices/download/${processId}`, {
    method: "get",
    config: {
      responseType: "blob",
    },
  });
};

export const downloadInvoicesCavali = (
  body: ISearchInvoicesRequest
): Promise<Blob> => {
  return httpClient(`valor/cavali/invoices/search/export`, {
    method: "post",
    body,
    config: {
      responseType: "blob",
    },
  });
};

export const downloadInvoicesCavaliId = (
  cavaliConsultId: string
): Promise<Blob> => {
  return httpClient(`valor/cavali/invoices/search/${cavaliConsultId}/export`, {
    method: "get",
    config: {
      responseType: "blob",
    },
  });
};