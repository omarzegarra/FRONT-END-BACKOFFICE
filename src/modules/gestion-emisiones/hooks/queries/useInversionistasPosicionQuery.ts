import { useQuery } from "@tanstack/react-query";
import { useDebounce } from "use-debounce";
import { adaptInversionistasPosicion } from "modules/gestion-emisiones/adapters/inversionistasPosicion.adapter";
import { getInversionistas } from "modules/gestion-emisiones/services/inversionistas.service";

export const useInversionistasPosicionQuery = (
  nombre?: string,
  esta01?: string,
  moneda?: "PEN" | "USD",
) => {
  const [debounceQ] = useDebounce(nombre, 300);

  return useQuery({
    queryKey: ["inversionistasPosicion", debounceQ, esta01, moneda],
    queryFn: async () => {
      const response = await getInversionistas(debounceQ ?? "", esta01, moneda);
      if (response?.success && Array.isArray(response?.data)) {
        return adaptInversionistasPosicion(response.data);
      }
      throw new Error("Respuesta inválida del backend de Inversionistas");
    },
    enabled: true,
    staleTime: 0,
  });
};
