import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import { IBodyDeleteValueRequest, IBodyGetCommentStatusRequest, IBodyGetValuesByCodeLetterRequest, IBodyIsinRequest, IParamsUploadValueRequest } from "../interfaces/request/body-value-letter.interface";
import { ICommentStatusResponse, IGetValuesByCodeLetterResponse } from "../interfaces/response/value-letter.interface";

export const updateIsinNumber = (body: IBodyIsinRequest): Promise<string> => {
  return httpClient(`valor/editarIsin`, {
    method: "put",
    body,
  });
};

export const getCommentStatus = (body: IBodyGetCommentStatusRequest): Promise<ICommentStatusResponse> => {
  return httpClient(`valor/valorEstado`, {
    method: "post",
    body,
  });
};

export const getValuesByCodeLetter = (body: IBodyGetValuesByCodeLetterRequest, page: number, size: number): Promise<IGetValuesByCodeLetterResponse> => {
  return httpClient(`carta/listar-valores?page=${page}&size=${size}`, {
    method: "post",
    body,
  });
};

export const deleteValue = (body: IBodyDeleteValueRequest): Promise<BaseResponse> => {
  return httpClient(`valor/anular`, {
    method: 'put',
    body
  });
};

export const uploadValue = (params: IParamsUploadValueRequest, body: FormData) => {
  return httpClient(`valor/cargar?codEmpresa=${params.codEmpresa}&codCarta=${params.codCarta}&codValor=${params.codValor}&usuLog=${params.usuLog}`, {
    method: 'post',
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};