import { useQuery } from "@tanstack/react-query";
import { getCronogramaConsolidado } from "modules/gestion-emisiones/services/cronograma.service";
import { adaptCronogramaConsolidado } from "modules/gestion-emisiones/adapters/cronograma.adapter";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useCronogramaConsolidadoQuery = (
  emisionId: string,
  moneda: string,
  monedaComision?: string,
) => {
  return useQuery({
    queryKey: ["cronograma-consolidado", emisionId, moneda, monedaComision],
    queryFn: async () => {
      try {
        const response = await getCronogramaConsolidado(emisionId);
        if (response?.success && Array.isArray(response.data)) {
          return adaptCronogramaConsolidado(
            response.data,
            moneda,
            monedaComision,
          );
        }
        throw invalidBackendResponse(
          "consultar el cronograma consolidado",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError(
          "consulta del cronograma consolidado",
          error,
        );
        throw error;
      }
    },
    enabled: !!emisionId && !!moneda,
    retry: false,
  });
};
