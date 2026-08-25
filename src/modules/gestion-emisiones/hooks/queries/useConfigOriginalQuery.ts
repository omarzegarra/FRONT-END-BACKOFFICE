import { useQuery } from "@tanstack/react-query";
import { getConfigOriginal } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useConfigOriginalQuery = (nemonico: string) => {
  return useQuery({
    queryKey: ["config-original", nemonico],
    queryFn: async () => {
      const res = await getConfigOriginal(nemonico);
      return (res as any)?.data ?? null;
    },
    enabled: !!nemonico,
    staleTime: 0,
  });
};
