import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ICustomerInformationResponse } from "../interface/customer-infomation.interface";
import { ICustomerInformationNewResponse } from "../interface/customer-infomation.interface.new";
import { ISearchPrecedentRequest } from "../../../consult-card/interface/search-precedent-request.interface";
import { IDownloadCardInformationBody } from "../interface/download-card-information.interface";
import { ICustomerJuridicalInformationResponse } from "../interface/customer-juridical-information.interface";


export const getCustomerInformationNew = (
  corpCode : string,
  customerCode: string
): Promise<BaseResponse<ICustomerInformationNewResponse>> => {
  return httpClient(`consulta/informacion-analisis-cliente-v2/${corpCode}/${customerCode}`, {
    method: "get",
  });
};

export const getCustomerInformation = (
  customerCode: string
): Promise<BaseResponse<ICustomerInformationResponse>> => {
  return httpClient(`consulta/informacion-analisis-cliente/${customerCode}`, {
    method: "get",
  });
};

export const postSearchPrecedent = (
  body: ISearchPrecedentRequest
): Promise<BaseResponse<ICustomerInformationResponse>> => {
  return httpClient("consulta/buscar-antecedente-independiente", {
    method: "post",
    body,
  });
};

export const postSearchPrecedentV2 = (
  body: ISearchPrecedentRequest
): Promise<BaseResponse<ICustomerInformationNewResponse>> => {
  return httpClient("consulta/buscar-antecedente-independiente-v2", {
    method: "post",
    body,
  });
};

export const updateReportLaft = (
  body: IDownloadCardInformationBody
): Promise<BaseResponse<Number>> => {
  return httpClient("consulta/replicar-archivos-sharepoint", {
    method: "post",
    body,
  });
};

export const downloadCardInformationPlaft = (
  body: IDownloadCardInformationBody
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  return httpClient("ficha-cliente/descargar-ficha-informe", {
    method: "post",
    body: {
      ...body,
      tipoDocumentoFicha: "FICHA_CLIENTE_INFORME",
    },
    config: {
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};

export const getRequirementsCompliancePJ = (codigoEmpresa: string, codigoCliente: number): Promise<BaseResponse<ICustomerJuridicalInformationResponse>> => {
  return httpClient(`/consulta/informacion-analisis-cliente-pj/${codigoEmpresa}/${codigoCliente}`, {
    method: "get"
  });
};