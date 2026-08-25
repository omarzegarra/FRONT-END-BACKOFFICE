import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import {
  IConfirmarCambioRequest,
  IConfirmarCambioResponse,
  IListarClientesRequest,
  IListarClientesResponseData,
  ISolicitarCambioRequest,
  ISolicitarCambioResponse,
} from "../interfaces/cambio-funcionario.interface";

export const listarClientesCambioFuncionario = (
  body: IListarClientesRequest
): Promise<BaseResponse<IListarClientesResponseData>> => {
  return httpClient("cambio-funcionario/listar-clientes", {
    method: "post",
    body,
  });
};

export const solicitarCambioFuncionario = (
  body: ISolicitarCambioRequest
): Promise<BaseResponse<ISolicitarCambioResponse>> => {
  return httpClient("cambio-funcionario/solicitar", {
    method: "post",
    body,
  });
};

export const confirmarCambioFuncionario = (
  body: IConfirmarCambioRequest
): Promise<BaseResponse<IConfirmarCambioResponse>> => {
  return httpClient("cambio-funcionario/confirmar", {
    method: "post",
    body,
  });
};
