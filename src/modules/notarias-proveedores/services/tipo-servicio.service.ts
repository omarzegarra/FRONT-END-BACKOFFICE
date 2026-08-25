import httpClient from "@global/providers/HttpProvider/http.service";
import { ITipoServicioGetRequest, ITipoServicioDeleteRequest } from "../interfaces/request/solicitud.interface";
import { ITipoServiciosResponse } from "../interfaces/response/solicitud.interface";

const p = <T>(endpoint: string, options: Parameters<typeof httpClient>[1]): Promise<T> =>
  httpClient<T>(`spring-notaria-service/${endpoint}`, options);

export const getAllTipoServicio = (): Promise<ITipoServiciosResponse> =>
  p<ITipoServiciosResponse>("tipo-servicio/v1/list-all-tipo-servicio", { method: "get" });

export const getTipoServicio = (body: ITipoServicioGetRequest): Promise<any> =>
  p<any>("tipo-servicio/v1/get-tipo-servicio", { method: "post", body });

export const insertTipoServicio = (body: object): Promise<any> =>
  p<any>("tipo-servicio/v1/ins-tipo-servicio", { method: "post", body });

export const updateTipoServicio = (body: object): Promise<any> =>
  p<any>("tipo-servicio/v1/upd-tipo-servicio", { method: "post", body });

export const deleteTipoServicio = (body: ITipoServicioDeleteRequest): Promise<any> =>
  p<any>("tipo-servicio/v1/del-tipo-servicio", { method: "post", body });
