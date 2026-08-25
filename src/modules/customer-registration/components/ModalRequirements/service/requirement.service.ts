import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IExceptionCustomerResponse } from "../interface/exception-customer.interface";

export const getExceptionCustomer = (
  customerCode: string,
  company: string
): Promise<BaseResponse<IExceptionCustomerResponse>> => {
  return httpClient("cumplimiento/excepciones/obtener", {
    method: "post",
    body: {
      codCliente: customerCode,
      codEmpresa: company,
    },
  });
};
