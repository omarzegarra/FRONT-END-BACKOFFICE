import httpClient from "@global/providers/HttpProvider/http.service";
import { BodyRequestClientsSchema } from "../schema/body-request-consult-card.schema";
import { BaseResponse } from "@global/global.interface";
import { ICustomerDataResponse } from "../interface/customers-data-response.interface";
import { ICustomerInfoResponse } from "../interface/customer-info-response.interface";
import {
  ICustomerDownloadCard,
  ICustomerDownloadCardSAF,
} from "../interface/customer-download-card.interface";

export const getCustomersCosultCard = (
  page: string,
  size: string,
  body: BodyRequestClientsSchema
): Promise<BaseResponse<ICustomerDataResponse>> => {
  const pageNumber = page ? page : "1";
  const sizeNumber = size ? size : "5";

  return httpClient(`cliente/listar?page=${pageNumber}&size=${sizeNumber}`, {
    method: "post",
    body,
  });
};

export const getCustomerByCode = (
  codEmpresa: number,
  codCliente: number
): Promise<BaseResponse<ICustomerInfoResponse>> => {
  return httpClient("cliente/recuperar-info-cliente", {
    method: "post",
    body: {
      codEmpresa,
      codCliente,
    },
  });
};

export const postLookPrecedent = ({customerCode, company, documentNumber}:{customerCode: number, company: string, documentNumber: string}) => {
  return httpClient("consulta/buscar-antecedente", {
    method: "post",
    body: {
      codigoCliente: customerCode,
      codigoEmpresa: company,
      numeroDocumento: documentNumber,
    },
  });
};

export const editCavali = (
  cavaliNumber: string,
  customerCode: number,
  company: string,
  user: string,
  typeDocument: string,
  numberDocumento : string
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/editar-cavali", {
    method: "post",
    body: {
      codCavali: +cavaliNumber,
      codCliente: customerCode,
      usuario: user,
      codEmpresa: company,
      tipoDocumento : typeDocument,
      numeroDocumento : numberDocumento
    },
  });
};

export const downloadCard = (data: ICustomerDownloadCard): Promise<BaseResponse<{url: string, nombresDocumento: string}>> => {
  return httpClient("ficha-cliente/descargar-ficha-listado", {
    method: "post",
    body: {
      codigoCliente: data.customerCode,
      codigoEmpresa: data.company,
      numeroDocumento: data.documentNumber,
      tipoDocumento: data.documentType,
    },
  });
};

export const sendDigitalParticipantSignature = (
  customerCode: string,
  company: string,
  documentNumber: string,
  documentType: string,
  usuario : string
): Promise<BaseResponse> => {
  return httpClient("ficha-cliente/enviar-ficha-participes", {
    method: "post",
    body: {
      codigoCliente: customerCode,
      codigoEmpresa: company,
      numeroDocumento: documentNumber,
      tipoDocumento: documentType,
      usuario: usuario
    },
  });
};

export const sendDigitalOfficeSignature = (
  customerCode: string,
  company: string,
  documentNumber: string,
  documentType: string,
  usuario : string
): Promise<BaseResponse> => {
  return httpClient("firma-representante/envio-firma", {
    method: "post",
    body: {
      codigoCliente: customerCode,
      codigoEmpresa: company,
      numeroDocumento: documentNumber,
      tipoDocumento: documentType,
      usuario : usuario
    },
  });
};


export const downloadCardsSAF = (
  data: ICustomerDownloadCardSAF
): Promise<{
  data: Blob;
  headers: Record<string, string>;
}> => {
  return httpClient("ficha-cliente/descargar-ficha-cliente", {
    method: "post",
    body: {
      codigoCliente: data.customerCode,
      codigoEmpresa: data.company,
      numeroDocumento: data.documentNumber,
      tipoDocumento: data.documentType,
      tipoDocumentoFicha: data.documentTypeCard,
    },
    config: {
      responseType: "blob",
    },
    expectedType: "Blob",
  });
};
