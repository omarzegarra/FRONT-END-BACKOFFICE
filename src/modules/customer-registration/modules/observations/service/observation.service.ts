import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IObservationsResponse } from "../interface/observations.interface";

export const getObservations = (
  customerCode: string,
  company: string
): Promise<BaseResponse<IObservationsResponse>> => {
  return httpClient(
    `cumplimiento/observaciones?codCliente=${customerCode}&codemp=${company}`,
    {
      method: "get",
    }
  );
};

export const sendChatObservation = (body: FormData): Promise<BaseResponse> => {
  return httpClient("cumplimiento/observaciones", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const senFileApproveCompliance = (body: FormData): Promise<BaseResponse> => {
  return httpClient("cumplimiento/observaciones/guardar-archivos-aprobacion", {
    method: "post",
    body,
    config: {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  });
};

export const approveObservation = (
  customerCode: string,
  company: string,
  codusu: string
): Promise<BaseResponse> => {
  return httpClient(
    `cumplimiento/observaciones/aprobar-cliente?codCliente=${customerCode}&codemp=${company}&codusu=${codusu}`,
    {
      method: "get",
    }
  );
};
