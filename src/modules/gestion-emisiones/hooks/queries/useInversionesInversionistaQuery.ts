import { useQuery } from "@tanstack/react-query";
import { getInversionesInversionista } from "modules/gestion-emisiones/services/inversiones-inversionistas.service";
import { adaptInversionesInversionista } from "modules/gestion-emisiones/adapters/inversionesInversionistas.adapter";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils"

export const useInversionesInversionistaQuery = (
  ccli01: string | null,
  esta01?: string,
  moneda?: "PEN" | "USD",
) => {
  return useQuery({
    queryKey: ["inversionesInversionista", ccli01, esta01, moneda],
    queryFn: async () => {
      try {
        const response = await getInversionesInversionista(
          ccli01!,
          esta01,
          moneda,
        );
        if (response?.success && Array.isArray(response?.data)) {
          return adaptInversionesInversionista(response.data);
        }
        throw invalidBackendResponse(
          "consultar las inversiones del inversionista",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de inversiones del inversionista",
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
