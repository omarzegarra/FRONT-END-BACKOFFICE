import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

import {
  IPagosPasivosRequest,
  IPagosPasivosResponse,
  ILimpiarRegistrosResponse,
  ISaldoPanelGastoParams,
  ISaldoPanelGastoResponse,
  ITrxConSaldoParams,
  ITrxConSaldoResponse,
  IVistasPanelResponse,
} from "../interface/monthly-payments.interface";

// Prefijo del microservicio (mismo gateway/dominio que el resto del proyecto).
const BASE = "saf-pagos-mensuales-back/v1";

// Quita claves con valor undefined/null/"" para no enviar filtros vacíos.
const cleanParams = (params: Record<string, unknown>): Record<string, unknown> => {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, v]) => v !== undefined && v !== null && v !== ""
    )
  );
};

// ===== Api 1: combos del panel (estado 0 = panel, 1 = histórico) =====
export const getVistasPanelService = (
  estado: number
): Promise<BaseResponse<IVistasPanelResponse>> => {
  return httpClient(`${BASE}/saldos-panel-gasto/vistas-panel`, {
    method: "get",
    params: { estado },
  });
};

// ===== Api 2: consulta del panel de gastos =====
// Si se omiten pagina/tamPagina, el backend devuelve el total (isFullQuery).
export const getSaldoPanelGastoService = (
  params: ISaldoPanelGastoParams
): Promise<BaseResponse<ISaldoPanelGastoResponse>> => {
  return httpClient(`${BASE}/saldos-panel-gasto/consulta-panel`, {
    method: "get",
    params: cleanParams(params as Record<string, unknown>),
  });
};

// ===== Api 3: TRX con saldo (reporte histórico) =====
export const getTrxConSaldoService = (
  params: ITrxConSaldoParams
): Promise<BaseResponse<ITrxConSaldoResponse>> => {
  return httpClient(`${BASE}/trx-con-saldo/consulta`, {
    method: "get",
    params: cleanParams(params as Record<string, unknown>),
  });
};

// ===== Api 4: procesar pagos pasivos (una llamada por registro) =====
export const procesarPagosPasivosService = (
  body: IPagosPasivosRequest
): Promise<BaseResponse<IPagosPasivosResponse>> => {
   const nombre = useAuthStore.getState().user;
  return httpClient(`${BASE}/pagos-pasivos/procesar`, {
    method: "post",
    body,
    params: { nombre },
  });
};


// ===== Api 5: limpiar registros (DELETE, sin body) =====
export const limpiarRegistrosService = (): Promise<
  BaseResponse<ILimpiarRegistrosResponse>
> => {
  return httpClient(`${BASE}/pagos-pasivos/limpiar-registros`, {
    method: "delete",
  });
};