import { BaseResponse } from "@global/global.interface";
import { IRegisterMultiCompanyBody } from "../interfaces/multi-company.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const registerMultiCompany = (
  body: IRegisterMultiCompanyBody
): Promise<BaseResponse> => {
  return httpClient("cliente/p-juridica/registrar/multiempresa-juridica", {
    method: "post",
    body,
  });
};