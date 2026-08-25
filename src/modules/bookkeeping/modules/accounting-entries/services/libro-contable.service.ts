import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ILibroCajaBancosResponse, ILibroDiarioResponse, ILibroMayorResponse } from "../interface/accounting-entries.interface";

export const getReportLibroDiarioNumeroDocumento = (
  params: {
    companyCode: number;
    periodo: string;   // formato: "01/01/2025"
    page: number;
    size: number;
  }
): Promise<BaseResponse<ILibroDiarioResponse[]>> => {
  const { companyCode, periodo, page, size } = params;
  return httpClient(`/account-closure/report/libro-diario-numero-documento/preview?companyCode=${companyCode}&periodo=${periodo}&page=${page}&size=${size}`,
    { method: "get" }
  );
};

export const getReportLibroMayorCuentaMonedaNacional = (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
    page: number;
    size: number;
  }
): Promise<BaseResponse<ILibroMayorResponse[]>> => {
  const { companyCode, periodo, page, size } = params;
  return httpClient(`/account-closure/report/libro-mayor-cuentas-monedas-nacional/preview?companyCode=${companyCode}&periodo=${periodo}&page=${page}&size=${size}`,
    { method: "get" }
  );
};

export const getReportLibroCajaBancos = (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
    page: number;
    size: number;
  }
): Promise<BaseResponse<ILibroCajaBancosResponse[]>> => {
  const { companyCode, periodo, page, size } = params;
  return httpClient(`/account-closure/report/libro-caja-bancos/preview?companyCode=${companyCode}&periodo=${periodo}&page=${page}&size=${size}`,
    { method: "get" }
  );
};