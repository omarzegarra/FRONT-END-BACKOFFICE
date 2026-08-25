import httpClient from "@global/providers/HttpProvider/http.service";

import { BaseResponse } from "@global/global.interface";
import { IExportExcelRequest } from "modules/values/interfaces/request/body-export-excel.interface";
import { ICustodyResponse } from "../interfaces/response/custody-letter.interface";
import { IBodyCompanyPermissionRequest } from "../interfaces/request/company-permission.interface";
import { ICompanyByPermissionResponse } from "../interfaces/response/company-permission.interface";
import { IBodyCustomersRequest } from "../interfaces/request/customers-company.interface";
import { ICustomerByCompanyResponse } from "../interfaces/response/customers-company.interface";
import { IGetRequiredResponse } from "../interfaces/response/requiered.interface";
import { IBodyCustodyRequest } from "../interfaces/request/custody-letter.interface";
import { BodyCreateCommentSchema } from "../modules/custody/schemas/create-comment.schema";


export const getCustody = (
  body: IBodyCustodyRequest | {},
  page?: number,
  size?: number
): Promise<ICustodyResponse> => {
  const numberPage = page ? `page=${page}` : "page=1";
  const numberSize = size ? `&size=${size}` : "&size=5";

  const filter = numberPage + numberSize;

  return httpClient(`carta/listar?${filter}`, {
    method: "post",
    body,
  });
};

export const getCompanyByPermission = (
  body: IBodyCompanyPermissionRequest
): Promise<ICompanyByPermissionResponse[]> => {
  return httpClient("empresa/listar", {
    method: "post",
    body,
  });
};

export const getCustomers = (
  body: IBodyCustomersRequest
): Promise<ICustomerByCompanyResponse> => {
  return httpClient("carta/clientes", {
    method: "post",
    body,
  });
};

export const getRequired = (search: string): Promise<IGetRequiredResponse> => {
  return httpClient(`carta/obligado/${search}`, {
    method: "get",
  });
};

export const exportExcel = (
  body: IExportExcelRequest,
): Promise<Blob> => {
  return httpClient(
    `valor_excel/exportar`,
    {
      method: "post",
      body,
      config: {
        responseType: "blob",
      },
    }
  );
};

export const importExcel = (
  body: FormData,
  userCode: string,
  userName: string,
  moduleCode: string,
  optionCode: string,
):Promise<BaseResponse> => {
  return httpClient(
    `valor_excel/importar?codUsuario=${userCode}&codModulo=${moduleCode}&codOpcion=${optionCode}&usuario=${userName}`,
    {
      method: "post",
      body,
      config: {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    }
  );
};

export const createComment = (body:BodyCreateCommentSchema):Promise<BaseResponse> => {
  return httpClient("valor/comentario/crear", {
    method: "post",
    body,
  });
}

export const getMaestroConfiguracion = (digide: string): Promise<any> => {
  return httpClient(`valor/maestro-configuracion/${digide}`, {
    method: "get",
  });
};
