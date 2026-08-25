import { useQuery } from "@tanstack/react-query";
import { getCronogramaVersiones } from "modules/gestion-emisiones/services/cronograma.service";

export const useCronogramaVersionesQuery = (nemonico: string) =>
  useQuery({
    queryKey: ["cronograma-versiones", nemonico],
    queryFn: async () => (await getCronogramaVersiones(nemonico)).data ?? [],
    enabled: Boolean(nemonico),
  });
