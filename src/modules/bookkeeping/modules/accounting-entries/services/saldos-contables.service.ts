import { BaseResponse } from "@global/global.interface";
import { IAsientosContablesResponse, ISaldoCuentaDolares10DigitosResponse, ISaldoCuentaDolares2DigitosResponse } from "../interface/accounting-entries.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getReportSaldoCuentaDolares2Digitos = (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<BaseResponse<ISaldoCuentaDolares2DigitosResponse>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/saldos-cuentas-dolares-2-digitos/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};

export const getReportSaldoCuentasDolares10Digitos = (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
  }
): Promise<BaseResponse<ISaldoCuentaDolares10DigitosResponse>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/saldos-cuentas-dolares-10-digitos/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};