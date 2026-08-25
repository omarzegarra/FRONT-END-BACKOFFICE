import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IRegisterExtraCardRequest } from "../interface/register-extra-card.interface";

export const registerOtherCard = (
  body: IRegisterExtraCardRequest
): Promise<BaseResponse> => {
  return httpClient("cliente/p-natural/registro/multiempresa", {
    method: "post",
    body,
  });
};
