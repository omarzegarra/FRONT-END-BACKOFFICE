import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { BankReconciliationResponse, CalcFlag, ChargeAllocationRequest, ChargeAllocationResponse, ClosureStatusResponse, CuentasActivasResponse, ExchangeAdjustmentRequest, ExchangeAdjustmentJobResponse, IPatrimonyCloseResponse, MassiveChargeAllocationRequest, MassiveChargeAllocationResponse, MassiveExchangeAdjustmentRequest, MassiveExchangeAdjustmentResponse, PatrimonyCloseResponse } from "../interface/accounting-close.interface";
import { ClosureRequest } from "../interface/closure-request.interface";

export const getAccountingCloseList = (params: Record<string, number>, period: string, calc: string): Promise<BaseResponse<IPatrimonyCloseResponse>> => {
    const { page, size, companyCode } = params;
    return httpClient(`/patrimony/search-patrimonies?companyCode=${companyCode}&period=${period}&calc=${calc}&page=${page}&size=${size}`, {
        method: "get",
    });
};

export const getPatrimonyList = (
  params: { page: number; size: number; companyCode: number },
  period: string,
  calc: CalcFlag
): Promise<BaseResponse<IPatrimonyCloseResponse>> => {
  const { page, size, companyCode } = params;
  return httpClient(`/patrimony/list-patrimonies?companyCode=${companyCode}&period=${encodeURIComponent(period)}&calc=${calc}&page=${page}&size=${size}`,
    { method: "get" }
  );
};

export const sendClosure = (body: ClosureRequest): Promise<BaseResponse> => {
    return httpClient(`account-closure/closure-by-period`, {
        method: "post",
        body,
    });
};

export const getClosureStatus = (
  processId: string
): Promise<BaseResponse<ClosureStatusResponse>> => {
  return httpClient(`/account-closure/closure-by-period/status/${processId}`, {
    method: "get",
  });
};

export const getBankReconciliation = (
  anio: number,
  mes: number,
  companyCode: number,
  page: number,
  size: number, 
  calculo: string
): Promise<
  BaseResponse<{
    items: BankReconciliationResponse[];
    pagination: { page: number; size: number; totalPages: number; totalItems: number };
  }>
> => {
  return httpClient(
    `/bank-reconciliation/${anio}/${mes}/${companyCode}?page=${page}&size=${size}&calculo=${calculo}`,
    { method: "get" }
  );
};

export const getCuentasActivas = (
  anio: number,
  mes: number,
  userCode: number,
  page: number,
  size: number,
  type: string
): Promise<
  BaseResponse<{
    items: CuentasActivasResponse[];
    pagination: { page: number; size: number; totalPages: number; totalItems: number };
  }>
> => {
  return httpClient(
    `/patrimony/search?userCode=${userCode}&period=${mes.toString().padStart(2, "0")}/${anio}&page=${page}&size=${size}&type=${type}`,
    { method: "get" }
  );
};

export const getPatrimonyClosure = (
  anio: number,
  page: number,
  size: number,
): Promise<BaseResponse<{
  items: PatrimonyCloseResponse[];
  pagination: { page: number; size: number; totalPages: number; totalItems: number };
}>
> => {
  return httpClient(
    `/patrimony/obtener-patrimonios-cerrados?anio=${anio}&page=${page}&size=${size}`,
    { method: "get" }
  );
}

export const getPatrimonyClosureExcel = async (
  anio: number
): Promise<any> => {
    const response = await httpClient(`/patrimony/obtener-patrimonios-cerrados/excel?anio=${anio}`,
        { method: "get", config: { responseType: "arraybuffer", }, }
    );

    const blob = new Blob([response as any], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });

    const link = document.createElement("a");
    const href = window.URL.createObjectURL(blob);
    link.href = href;
    link.setAttribute("download", `CONSOLIDADO_PATRIMONIO_${anio}.xlsx`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(href);
};

export const getCuentasActivasExcel = async (
  anio: number,
  mes: number
): Promise<any> => {

  const response = await httpClient(
    `/patrimony/search/excel?mes=${mes}&anio=${anio}`,
    { method: "get", config: { responseType: "arraybuffer", }, }
  );

  const blob = new Blob([response as any], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `ULTIMO_CIERRER_${anio}.xlsx`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);

};

export const processExchangeAdjustment = (
  body: ExchangeAdjustmentRequest
): Promise<BaseResponse<ExchangeAdjustmentJobResponse>> => {
  return httpClient(
    `/account-closure/exhange-difference-adjustment/process`,
    {
      method: "post",
      body,
    }
  );
};

export const processChargeAllocation = (
  body: ChargeAllocationRequest
): Promise<BaseResponse<ChargeAllocationResponse>> => {
  return httpClient(`/account-closure/charge-allocation/process`, {
    method: "post",
    body,
  });
};

export const processExchangeAdjustmentMassive = (
  body: MassiveExchangeAdjustmentRequest
): Promise<BaseResponse<MassiveExchangeAdjustmentResponse>> => {
  return httpClient(
    `/account-closure/exhange-difference-adjustment/massive-process`,
    {
      method: "post",
      body,
    }
  );
};

export const processChargeAllocationMassive = (
  body: MassiveChargeAllocationRequest
): Promise<BaseResponse<MassiveChargeAllocationResponse>> => {
  return httpClient(
    `/account-closure/charge-allocation/massive-process`,
    {
      method: "post",
      body,
    }
  );
};

export const downloadChargeAllocationPdf = async (
  body: {
    codEmpresa: string;
    ano: number;
    mes: number;
    usuario: string;
    formato: "PDF";
  }
): Promise<void> => {
  const mimeType = "application/pdf";

  const response = await httpClient(`account-closure/charge-allocation/pdf`, {
    method: "post",
    config: { responseType: "arraybuffer" },
    body: body
  });

  const blob = new Blob([response as any], { type: mimeType });
  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `CargasImputables_${body.codEmpresa}_${body.ano}${body.mes}.pdf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);
};

export const downloadExchangeDifferenceAdjustmentPdf = async (
  body: {
    companyCode: string;
    year: number;
    month: number;
    day: string;
  }
): Promise<void> => {
  const mimeType = "application/pdf";

  const response = await httpClient(`account-closure/exhange-difference-adjustment/report?companyCode=${body.companyCode}&year=${body.year}&month=${body.month}&day=${body.day}`, {
    method: "get",
    config: { responseType: "arraybuffer" },
    body: body
  });

  const blob = new Blob([response as any], { type: mimeType });
  const link = document.createElement("a");
  const href = window.URL.createObjectURL(blob);
  link.href = href;
  link.setAttribute("download", `AjusteTipoCambio_${body.companyCode}_${body.year}${body.month}${body.day}.pdf`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(href);
};
