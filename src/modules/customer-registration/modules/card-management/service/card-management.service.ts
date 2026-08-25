import { BaseResponse } from "@global/global.interface";
import { ISignatureRepresentativesInterface } from "../interface/ISignatureRepresentatives.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const postSignatureRepresentatives = (
  body: ISignatureRepresentativesInterface[]
): Promise<BaseResponse> => {
  return httpClient("firma-representante/enviar-fichas-representantes-multiples", {
    method: "post",
    body,
  });
};