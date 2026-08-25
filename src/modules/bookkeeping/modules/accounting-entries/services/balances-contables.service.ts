import { BaseResponse } from "@global/global.interface";
import { IAsientosContablesResponse, IBalanceComprobacion2DigitosResponse, IBalanceComprobacionResponse, IBalanceEEFFResponse } from "../interface/accounting-entries.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getReportBalanceComprobacionConsolidado = (
  params: {
    companyCode: number;
    periodo: string;   // formato MM/yyyy → Ej: "01/2025"
  }
): Promise<BaseResponse<IBalanceComprobacionResponse[]>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/balance-comprobacion-consolidado/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};

export const getReportBalanceComprobacion2Digitos = (
  params: {
    companyCode: number;
    periodo: string; // formato dd/MM/yyyy
  }
): Promise<BaseResponse<IBalanceComprobacion2DigitosResponse[]>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/balance-comprobacion-2-digitos/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};

export const getReporteBalanceEEFF = (
 params: { companyCode: number, periodo: string },
): Promise<BaseResponse<IBalanceEEFFResponse[]>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/ajuste-tipo-cambio/preview?companyCode=${companyCode}&periodo=${encodeURIComponent(periodo)}`,
    { method: "get" }
  );
};