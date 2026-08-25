import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import { IBodyDeleteLetterDocumentRequest, IBodyDeleteLetterRequest, IBodyLetterListRequest, IBodyLetterUpload } from "../modules/custody/interfaces/request/body-letters.request.interface";
import { IBodyReportRequest } from "../modules/custody/interfaces/request/body-report-letter.interface";
import { ILetterListResponse } from "../modules/custody/interfaces/response/letter.interface";
import { IBodyGetLetterInstruction, IBodyUpdateLetterInstruction, IRegisterLetterInstructionRequest } from "../interfaces/request/register-letter-instruction.interface";
import { IGetLetterInstructionResponse, IRegisterLetterInstructionResponse } from "../interfaces/response/register-letter-instruction.interface";
import { GetResponseObligorsSchema } from "../modules/register-letters/schemas/letter-instruction.schema";

export const getLettersList = (body: IBodyLetterListRequest): Promise<ILetterListResponse> => {
  return httpClient("carta/listarIsin", {
    method: "post",
    body,
  });
};

export const sendReport = (body: IBodyReportRequest): Promise<BaseResponse> => {
  return httpClient("carta/informar", {
    method: "post",
    body
  });
};

export const letterUpload = ({ companyCode, letterCode, user, body }: IBodyLetterUpload): Promise<BaseResponse> => {
  return httpClient(`carta/cargar?codEmpresa=${companyCode}&codCarta=${letterCode}&usuLog=${user}`, {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const deleteLetterDocument = (body: IBodyDeleteLetterDocumentRequest): Promise<BaseResponse> => {
  return httpClient("carta/eliminarDoc", {
    method: "delete",
    body,
  });
};

export const deleteLetter = (body: IBodyDeleteLetterRequest) => {
  return httpClient("carta/anular", {
    method: "put",
    body
  });
};

export const registerLetterInstruction = (body: IRegisterLetterInstructionRequest): Promise<IRegisterLetterInstructionResponse> => {
  return httpClient("carta", {
    method: "post",
    body
  });
};

export const updateLetterInstruction = (body: IBodyUpdateLetterInstruction): Promise<BaseResponse> => {
  return httpClient("carta", {
    method: "put",
    body
  });
};

export const getLetterInstruction = (body: IBodyGetLetterInstruction): Promise<IGetLetterInstructionResponse> => {
  return httpClient("carta/recuperar", {
    method: "post",
    body
  });
};


export const getObligors = (param: string): Promise<GetResponseObligorsSchema> => {
  return httpClient(`/carta/obligado/${param}`, {
    method: "get",
  });
};
