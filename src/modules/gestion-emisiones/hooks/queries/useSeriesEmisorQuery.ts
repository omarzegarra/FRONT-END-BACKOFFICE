import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { adaptSeriesEmisor } from "modules/gestion-emisiones/adapters/seriesEmisor.adapter";
import { getSeriesEmisor } from "modules/gestion-emisiones/services/serieEmisor.service";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useSeriesEmisorQuery = (params: {
  moneda: string;
  cemi: string;
  sigla: string;
  search?: string;
  enabled: boolean;
  initialCode?: string;
}) => {
  const [debounceQ] = useDebounce(params.search, 300);

  return useQuery({
    queryKey: [
      "series-emisor",
      params.moneda,
      params.cemi,
      params.sigla,
      debounceQ,
      params.initialCode,
    ],
    queryFn: async () => {
      try {
        const response = await getSeriesEmisor(
          params.moneda,
          params.cemi,
          params.sigla,
        );
        if (response?.success && Array.isArray(response?.data)) {
          return adaptSeriesEmisor(response.data);
        }
        throw invalidBackendResponse(
          "consultar las series del emisor",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError("consulta de series del emisor", error);
        throw error;
      }
    },
    enabled: !!params.enabled,
    staleTime: 0,
    retry: false,
  });
};
