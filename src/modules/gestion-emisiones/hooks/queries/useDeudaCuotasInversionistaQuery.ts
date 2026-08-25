import { useQuery } from "@tanstack/react-query";
import { getDeudaCuotasInversionista } from "modules/gestion-emisiones/services/deuda-cuotas-inversionista.service";
import type { DeudaCuotaInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useDeudaCuotasInversionistaQuery = (
  ccli01: string,
  nemonico: string,
  version?: number | null,
) =>
  useQuery({
    queryKey: ["deudaCuotasInversionista", ccli01, nemonico, version],
    queryFn: async () => {
      try {
        const response = await getDeudaCuotasInversionista(
          ccli01,
          nemonico,
          version,
        );
        if (response?.success && Array.isArray(response.data))
          return response.data;
        throw invalidBackendResponse(
          "consultar la deuda de cuotas del inversionista",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de deuda de cuotas del inversionista",
          error,
        );
        throw error;
      }
    },
    enabled: Boolean(ccli01 && nemonico),
    staleTime: 15 * 1000,
    refetchOnMount: "always",
    retry: false,
  });
