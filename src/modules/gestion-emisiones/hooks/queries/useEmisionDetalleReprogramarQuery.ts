import { useQuery } from "@tanstack/react-query";
import { getEmisionDetalle } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useEmisionDetalleReprogramarQuery = (nemonico: string) => {
  return useQuery({
    queryKey: ["emision-detalle-reprogramar", nemonico],
    queryFn: async () => {
      const response = await getEmisionDetalle(nemonico);
      return response.data;
    },
    enabled: !!nemonico,
  });
};
