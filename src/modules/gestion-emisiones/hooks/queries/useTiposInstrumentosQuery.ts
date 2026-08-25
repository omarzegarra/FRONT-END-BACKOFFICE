import { useQuery } from "@tanstack/react-query";
import { adaptTiposInstrumentos } from "modules/gestion-emisiones/adapters/tipoInstrumentos.adapter";
import { getTiposInstrumentos } from "modules/gestion-emisiones/services/tipoInstrumentos.service";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils"

export const useTiposInstrumentosQuery = (search: string) => {
  return useQuery({
    queryKey: ["tipos-instrumentos", search],
    queryFn: async () => {
      try {
        const response = await getTiposInstrumentos(search || undefined);
        if (response?.success && Array.isArray(response?.data)) {
          return adaptTiposInstrumentos(response.data);
        }
        throw invalidBackendResponse(
          "consultar los tipos de instrumento",
          response,
        );
      } catch (error) {
        reportGestionEmisionesError("consulta de tipos de instrumento", error);
        throw error;
      }
    },
    enabled: true,
    staleTime: 5 * 60 * 1000,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
