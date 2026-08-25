import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  EstadoPagoResponse,
  RegistrarPagoInversionistaRequest,
} from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export interface RegistrarPagoInversionistaResponse {
  success: boolean;
  message: string;
  data?: unknown;
}

export interface EstadoPagoApiResponse {
  success: boolean;
  message: string;
  data?: EstadoPagoResponse;
}

export const registrarPagoInversionista = async (
  payload: RegistrarPagoInversionistaRequest,
): Promise<RegistrarPagoInversionistaResponse> => {
  return httpClient<RegistrarPagoInversionistaResponse>(
    "st-emisiones/api/v1/inversionistas/pagos",
    {
      method: "post",
      body: payload,
    },
  );
};

export const getEstadoPago = async (
  ccli01: string,
  nemonico: string,
  tipo: "CUPON" | "RETENCION" = "CUPON",
  nroCuota?: number,
): Promise<EstadoPagoApiResponse> => {
  const params = new URLSearchParams({
    nemonico,
    tipo,
  });
  if (nroCuota !== undefined) params.set("nroCuota", String(nroCuota));
  return httpClient<EstadoPagoApiResponse>(
    `st-emisiones/api/v1/inversionistas/${encodeURIComponent(ccli01)}/estado-pago?${params.toString()}`,
    {
      method: "get",
    },
  );
};
