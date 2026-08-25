import httpClient from "@global/providers/HttpProvider/http.service";
import { ContractResponse } from "../interfaces/signature-management-response.interface";
import { BaseResponse } from "@global/global.interface";
import { UpdateSignatureStatusRequest } from "../interfaces/update-signature-status-request.interface";
import { ISignatoryCorpResponse } from "../interfaces/signature-corp-response.interface";
import {
  IRegisterSignatoryCorporateRequest,
  ISignatoryCorporateUpdateRequest,
  ISignatureCorporateRequest,
  IUpdateSignatureCorporateStatusRequest,
} from "../interfaces/signature-corp-request.interface";

export const getSignatures = ({
  company,
  params,
}: ISignatureManagementRequest): Promise<BaseResponse<ContractResponse>> => {
  const { page = 1, size = 5 } = params;

  return httpClient(`cliente/firma/obtener-lista?page=${page}&size=${size}`, {
    method: "post",
    body: {
      codEmpresa: company,
    },
  });
};

export const updateSignatureStatus = (
  body: UpdateSignatureStatusRequest
): Promise<BaseResponse> => {
  return httpClient(`cliente/firma/editar-estado`, {
    method: "post",
    body,
  });
};

export const getSignaturesCorporate = ({
  company,
  params,
}: ISignatureCorporateRequest): Promise<ISignatoryCorpResponse> => {
  const { page = 1, size = 5 } = params;

  return httpClient(
    `cliente/firma/obtener-firmcorp?page=${page}&size=${size}`,
    {
      method: "post",
      body: {
        codigoEmpresa: company,
      },
    }
  );
};

export const updateSignatureCorporate = (
  body: ISignatoryCorporateUpdateRequest
): Promise<BaseResponse> => {
  return httpClient(`cliente/firma/actualizar-firmcorp`, {
    method: "post",
    body,
  });
};

export const registerSignatureCorporate = (
  body: IRegisterSignatoryCorporateRequest
): Promise<BaseResponse> => {
  return httpClient(`cliente/firma/insertar-firmcorp`, {
    method: "post",
    body,
  });
};

export const updateSignatureCorporateStatus = (
  body: IUpdateSignatureCorporateStatusRequest
): Promise<BaseResponse> => {
  return httpClient(`cliente/firma/actualizar-estado-firmcorp`, {
    method: "post",
    body,
  });
};

export const getSendAuto = (company: string): Promise<BaseResponse<string>> => {
  return httpClient(`cliente/recuperar-envio-auto/${company}`, {
    method: "get",
  });
};

export const postSendAuto = (
  company: string,
  mode: string
): Promise<BaseResponse<string>> => {
  return httpClient(`cliente/editar-envio-auto`, {
    method: "post",
    body: {
      modo: mode,
      codEmpresa: company,
    },
  });
};
