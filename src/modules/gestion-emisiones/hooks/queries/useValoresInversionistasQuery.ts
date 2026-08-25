import { useQuery } from "@tanstack/react-query";
import { getInversionistasPorNemonico } from "modules/gestion-emisiones/services/valores.service";
import { adaptValoresInversionistas } from "modules/gestion-emisiones/adapters/valores.adapter";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useValoresInversionistasQuery = (emisionId: string) => {
  return useQuery({
    queryKey: ["valores-inversionistas", emisionId],
    queryFn: async () => {
      try {
        const response = await getInversionistasPorNemonico(emisionId);
        if (response?.success && Array.isArray(response?.data)) {
          return adaptValoresInversionistas(response.data);
        }
        throw invalidBackendResponse(
          "consultar los valores de los inversionistas",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de valores de los inversionistas",
          error,
        );
        throw error;
      }
    },
    enabled: !!emisionId,
    retry: false,
  });
};
