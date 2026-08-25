import { useQuery } from "@tanstack/react-query";
import { getCuponesInversionista } from "modules/gestion-emisiones/services/inversiones-inversionistas.service";
import { CuponInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useCuponesInversionistaQuery = (
  ccli01: string,
  moneda?: string,
) => {
  return useQuery({
    queryKey: ["cuponesInversionista", ccli01, moneda],
    queryFn: async () => {
      try {
        const response = await getCuponesInversionista(ccli01, moneda);
        if (response?.success && Array.isArray(response?.data)) {
          return response.data as CuponInversionistaResponse[];
        }
        throw invalidBackendResponse(
          "consultar los cupones del inversionista",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de cupones del inversionista",
          error,
        );
        throw error;
      }
    },
    enabled: !!ccli01,
    staleTime: 60 * 1000,
    retry: false,
  });
};
