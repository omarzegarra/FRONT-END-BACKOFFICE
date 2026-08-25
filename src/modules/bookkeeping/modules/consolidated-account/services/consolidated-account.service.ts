import { BaseResponse } from "@global/global.interface";
import { ILibroMayorResponse } from "../../accounting-entries/interface/accounting-entries.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getReportHistoricoCuentaMonedaNacional = (
  params: {
    companyCode: number;
    periodo: string;  // formato dd/MM/yyyy
    page: number;
    size: number;
  }
): Promise<BaseResponse<ILibroMayorResponse[]>> => {
  const { companyCode, periodo, page, size } = params;
  return httpClient(`/account-closure/report/historico-cuentas-monedas-nacional/preview?companyCode=${companyCode}&periodo=${periodo}&page=0&size=100`,
    { method: "get" }
  );
};