import httpClient from "@global/providers/HttpProvider/http.service";
import {
  BodyRequestCompaniesSchema,
  BodyRequestRequirementsSchema,
} from "../schema/registration-card-form.schema";
import { BaseResponse } from "@global/global.interface";
import { IResponseCompanyCustomer } from "../interface/response-company.interface";
import { IDocumentType } from "@global/interface/documents-type.interface";
import { IDocumentReniecResponse } from "@global/interface/document-reniec.interface";
import {
  IRequirementsByCustomerResponse,
  IRequirementsCustomerResponse,
} from "../interface/customer-requirements.interface";
import { IGetBusinessRulesRequest } from "../interface/get-business-rules.interface";
import { IShareCardResponse } from "../interface/response/share-card.interface";
import { IFilesObservationsCustomerResponse } from "../interface/response/files-observations-customer.interface";
import { IRegisterExtraCardRequest } from "../registration-card/natural-person/modules/extra-card-data/interface/register-extra-card.interface";

export const getCompaniesFilterCustomers = (
  body: BodyRequestCompaniesSchema
): Promise<BaseResponse<IResponseCompanyCustomer[]>> => {
  return httpClient("cliente/listar-empresas", {
    method: "post",
    body,
  });
};

export const getCustomerStatus = (): Promise<
  BaseResponse<{ codigo: string; descripcion: string }[]>
> => {
  return httpClient("cliente/listar-estados-cliente", {
    method: "get",
  });
};

export const getDocumentsType = (): Promise<BaseResponse<IDocumentType[]>> => {
  return httpClient("cliente/listar-tipo-documento", {
    method: "get",
  });
};

export const getDocumentReniec = (
  documentNumber: string
): Promise<BaseResponse<IDocumentReniecResponse>> => {
  return httpClient("api/reniec/buscar", {
    method: "post",
    body: { dni: documentNumber },
  });
};

export const getRequirementsCustomer = (): Promise<
  BaseResponse<IRequirementsCustomerResponse[]>
> => {
  return httpClient("cliente/listar-requisitos", {
    method: "get",
  });
};

export const postRequirementCustomer = (
  body: BodyRequestRequirementsSchema
): Promise<BaseResponse<IRequirementsByCustomerResponse>> => {
  return httpClient("cliente/listar-requisitos-cliente", {
    method: "post",
    body,
  });
};

export const postRequirementCustomerDocuments = (
  body: BodyRequestRequirementsSchema
): Promise<BaseResponse<IRequirementsByCustomerResponse>> => {
  return httpClient("cliente/listar-requisitos-cliente-documentos", {
    method: "post",
    body,
  });
};

export const getBusinessRules = (
  body: IGetBusinessRulesRequest
): Promise<BaseResponse<string>> => {
  return httpClient("cliente/indicador/recuperar", {
    method: "post",
    body,
  });
};

export const shareCard = ({
  companies,
  customerCode,
}: {
  customerCode: string;
  companies: string[];
}): Promise<BaseResponse<IShareCardResponse>> => {
  return httpClient("cliente/p-natural/registrar/buscar-fichas", {
    method: "post",
    body: {
      empresas: companies,
      codigoCliente: customerCode,
    },
  });
};

export const getFileObservation = (
  idFile: string
): Promise<BaseResponse<{ url: string; nombreDocumento: string }>> => {
  return httpClient(`cumplimiento/observaciones/files/${idFile}`, {
    method: "get",
  });
};

export const getAllFileObservations = (
  customerCode: string,
  company: string
): Promise<BaseResponse<IFilesObservationsCustomerResponse[]>> => {
  return httpClient(
    `cumplimiento/observaciones/files-observaciones-compliance?codCliente=${customerCode}&codemp=${company}`,
    {
      method: "get",
    }
  );
};

export const sendDocumentKeynuaMultiService = (
  body: IRegisterExtraCardRequest
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/multiempresa/registro", {
    method: "post",
    body,
  });
};

export const sendDocumentsKeynuaService = ({
  companyCode,
  customerCode,
  documentType,
  documentNumber,
  user,
  isRut,
  signatureType,
  operationNotification,
  isException,
  exceptionReason,
  exceptionReasonDescription,
  isMultiCompany,
  extraEmployeeCode,
}: {
  companyCode: string;
  customerCode: string;
  documentType: string;
  documentNumber: string;
  user: string;
  isRut: string;
  signatureType: string;
  operationNotification: string;
  isException: string;
  exceptionReason: string;
  exceptionReasonDescription: string;
  isMultiCompany: string;
  extraEmployeeCode: string;
}): Promise<BaseResponse<IShareCardResponse>> => {
  return httpClient("/ficha-cliente/generar-individual-virtual", {
    method: "post",
    body: {
      codigoEmpresa: companyCode,                
      codigoCliente: customerCode,
      tipoDocumento: documentType,
      numeroDocumento: documentNumber,
      usuario: user,
      isRut: isRut,
      tipoFirma: signatureType,
      notificacionOperacion: operationNotification,
      isExcepcion: isException,
      motivoExcepcion: exceptionReason,
      descMotivoExcepcion: exceptionReasonDescription,
      isMultiempresa: isMultiCompany,
      codFuncionarioExtra: extraEmployeeCode,
    },
  });
};

