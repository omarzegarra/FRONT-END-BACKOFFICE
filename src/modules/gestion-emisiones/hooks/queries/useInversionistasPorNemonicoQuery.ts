import { useQuery } from "@tanstack/react-query";
import { getInversionistasPorNemonico } from "modules/gestion-emisiones/services/emisionDetalle.service";
import { PatrimonioInversionistaResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export const useInversionistasPorNemonicoQuery = (nemonico: string) => {
  return useQuery({
    queryKey: ["inversionistas", nemonico],
    queryFn: async () => {
      const res = await getInversionistasPorNemonico(nemonico);
      return (res.data ?? []) as PatrimonioInversionistaResponse[];
    },
    enabled: !!nemonico,
  });
};
