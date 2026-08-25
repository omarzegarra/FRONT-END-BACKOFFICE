import { BaseResponse } from "@global/global.interface";
import { IAsientosContablesResponse, IIndiceLibroMayorMonedaResponse } from "../interface/accounting-entries.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getReportLibroMayorMonedaNacional = (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<BaseResponse<IIndiceLibroMayorMonedaResponse[]>> => {
  const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/indice-libro-mayor-moneda-nacional/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};

export const getIndiceCajaBancos = (
  params: {
    companyCode: number;
    periodo: string;   // formato dd/MM/yyyy
  }
): Promise<BaseResponse<IIndiceLibroMayorMonedaResponse[]>> => {
   const { companyCode, periodo } = params;
  return httpClient(`/account-closure/report/indice-libro-mayor-moneda-nacional/preview?companyCode=${companyCode}&periodo=${periodo}`,
    { method: "get" }
  );
};