import { useQuery } from "@tanstack/react-query";
import { getTasaRetencion } from "modules/gestion-emisiones/services/retencion.service";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export interface TasaRetencionResponse {
  codRetencion: string;
  tasa: number | null;
  descripcion: string | null;
  codPais?: string | null;
  tipoDoc?: string | null;
  esDomiciliado?: boolean;
  esJuridico?: boolean;
}

export const useTasaRetencionQuery = (
  ccli01: string,
  codRetencion?: string,
  codPais?: string,
) => {
  return useQuery({
    queryKey: ["tasaRetencion", ccli01, codRetencion, codPais],
    queryFn: async () => {
      try {
        const response = await getTasaRetencion(ccli01, codRetencion, codPais);
        if (response?.success && response?.data) {
          return response.data as TasaRetencionResponse;
        }
        throw invalidBackendResponse(
          "consultar la tasa de retención",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError("consulta de tasa de retención", error);
        throw error;
      }
    },
    enabled: !!ccli01,
    staleTime: 60 * 1000,
    retry: false,
  });
};
