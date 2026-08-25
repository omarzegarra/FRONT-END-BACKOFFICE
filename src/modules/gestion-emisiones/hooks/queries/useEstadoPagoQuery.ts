import { useQuery } from "@tanstack/react-query";
import { getEstadoPago } from "modules/gestion-emisiones/services/pagos-inversionista.service";
import type { EstadoPagoResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useEstadoPagoQuery = (
  ccli01: string,
  nemonico: string,
  tipo: "CUPON" | "RETENCION" = "CUPON",
  nroCuota?: number,
) =>
  useQuery({
    queryKey: ["estadoPago", ccli01, nemonico, tipo, nroCuota],
    queryFn: async () => {
      try {
        const response = await getEstadoPago(ccli01, nemonico, tipo, nroCuota);
        if (response?.success && response?.data) {
          return response.data as EstadoPagoResponse;
        }
        throw invalidBackendResponse("consultar el estado de pago", response);
      } catch (error) {
        reportGestionEmisionesError("consulta del estado de pago", error);
        throw error;
      }
    },
    enabled: !!ccli01 && !!nemonico,
    staleTime: 30 * 1000,
    retry: false,
  });
