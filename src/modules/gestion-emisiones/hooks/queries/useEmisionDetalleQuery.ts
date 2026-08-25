import { useQuery } from "@tanstack/react-query";
import { getEmisionDetalle } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useEmisionDetalleQuery = (emisionId: string) => {
  return useQuery({
    queryKey: ["emision-detalle-raw", emisionId],
    queryFn: async () => {
      const response = await getEmisionDetalle(emisionId);
      return response.data;
    },
    enabled: !!emisionId,
  });
};
