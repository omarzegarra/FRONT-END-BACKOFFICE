import { useQuery } from "@tanstack/react-query";
import { getSaldoPendiente } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useSaldoPendienteQuery = (nemonico: string, enabled: boolean) => {
  return useQuery({
    queryKey: ["saldo-pendiente", nemonico],
    queryFn: async () => {
      const res = await getSaldoPendiente(nemonico);
      return res.data ?? null;
    },
    enabled: !!nemonico && enabled,
    staleTime: 0,
  });
};
