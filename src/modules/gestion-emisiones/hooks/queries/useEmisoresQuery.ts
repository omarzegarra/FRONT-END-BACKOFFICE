import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { adaptEmisores } from "modules/gestion-emisiones/adapters/emisores.adapter";
import {
  getEmisorByCodigo,
  getEmisores,
} from "modules/gestion-emisiones/services/emisores.service";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useEmisoresQuery = (nombre?: string, initialCode?: string) => {
  const [debounceQ] = useDebounce(nombre, 300);

  return useQuery({
    queryKey: ["emisores", debounceQ, initialCode],
    queryFn: async () => {
      try {
        if (debounceQ) {
          const response = await getEmisores({
            nombre: debounceQ,
          });
          if (response?.success && Array.isArray(response?.data)) {
            return adaptEmisores(response.data);
          }
        }
        if (initialCode) {
          try {
            const found = await getEmisorByCodigo(initialCode);
            const emisorData = found?.data ?? found;
            if (emisorData) {
              return adaptEmisores(
                Array.isArray(emisorData) ? emisorData : [emisorData],
              );
            }
          } catch (error) {
            reportGestionEmisionesError(
              "consulta del emisor seleccionado",
              error,
            );
            throw error;
          }
        }
        const response = await getEmisores();
        if (response?.success && Array.isArray(response?.data)) {
          return adaptEmisores(response.data);
        }
        throw invalidBackendResponse("consultar los emisores", response);
      } catch (error) {
        reportGestionEmisionesError("consulta de emisores", error);
        throw error;
      }
    },
    enabled: true,
    staleTime: 0,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    retry: false,
  });
};
