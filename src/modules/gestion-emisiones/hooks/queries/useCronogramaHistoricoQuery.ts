import { useQuery } from "@tanstack/react-query";
import { getCronogramaHistorico } from "modules/gestion-emisiones/services/cronograma.service";

export const useCronogramaHistoricoQuery = (nemonico: string) => {
  return useQuery({
    queryKey: ["cronograma-historico", nemonico],
    queryFn: async () => {
      const res = await getCronogramaHistorico(nemonico);
      return (res as any)?.data ?? [];
    },
    enabled: !!nemonico,
    staleTime: 0,
  });
};
