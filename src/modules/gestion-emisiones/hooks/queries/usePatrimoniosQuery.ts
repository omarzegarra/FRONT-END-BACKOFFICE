import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { getPatrimonios } from "modules/gestion-emisiones/services/patrimonios.service";
import { adaptPatrimonios } from "modules/gestion-emisiones/adapters/patrimonios.adapter";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const usePatrimoniosQuery = (q?: string) => {
  const [debounceQ] = useDebounce(q, 300);

  return useQuery({
    queryKey: ["patrimonios", debounceQ],
    queryFn: async () => {
      const searchStr = debounceQ?.toLowerCase() ?? "";
      try {
        const response = await getPatrimonios(searchStr);
        if (response?.success && Array.isArray(response?.data)) {
          let adapted = adaptPatrimonios(response.data);
          if (searchStr) {
            adapted = adapted.filter(
              (e) =>
                e.label.toLowerCase().includes(searchStr) ||
                e.codsubg.toLowerCase().includes(searchStr),
            );
          }
          return adapted;
        }
        throw invalidBackendResponse("consultar los patrimonios", response);
      } catch (error) {
        reportGestionEmisionesError("consulta de patrimonios", error);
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
