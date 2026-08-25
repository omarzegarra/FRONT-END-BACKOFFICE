import { useQuery } from "@tanstack/react-query";
import { getConfigVersion } from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useConfigVersionQuery = (
  nemonico: string,
  version: number | null,
) =>
  useQuery({
    queryKey: ["configuracion-cronograma", nemonico, version],
    queryFn: async () => {
      if (version == null) return null;
      return (await getConfigVersion(nemonico, version)).data ?? null;
    },
    enabled: Boolean(nemonico) && version != null,
    staleTime: 0,
  });
