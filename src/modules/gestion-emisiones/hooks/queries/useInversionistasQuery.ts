import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { adaptInversionistas } from "modules/gestion-emisiones/adapters/inversionistas.adapter";
import { getInversionistas } from "modules/gestion-emisiones/services/inversionistas.service";
import { Inversionista } from "modules/gestion-emisiones/types/inversionistas.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

interface UseInversionistasQueryOptions {
  moneda?: "PEN" | "USD";
  conCuentaActiva?: boolean;
  enabled?: boolean;
}

export const useInversionistasQuery = (
  nombre?: string,
  {
    moneda,
    conCuentaActiva = false,
    enabled = true,
  }: UseInversionistasQueryOptions = {},
) => {
  const [debounceQ] = useDebounce(nombre, 300);

  return useQuery<Inversionista[]>({
    queryKey: ["inversionistas", debounceQ, moneda, conCuentaActiva],
    queryFn: async () => {
      try {
        const response = await getInversionistas(
          debounceQ ?? "",
          undefined,
          moneda,
          conCuentaActiva,
        );
        if (response?.success && Array.isArray(response?.data)) {
          return adaptInversionistas(response.data);
        }
        throw invalidBackendResponse("consultar los inversionistas", response);
      } catch (error) {
        reportGestionEmisionesError("consulta de inversionistas", error);
        throw error;
      }
    },
    enabled,
    staleTime: 0,
    retry: false,
  });
};
