import { useQuery } from "@tanstack/react-query";
import { getEmisionDetalle } from "modules/gestion-emisiones/services/emisionDetalle.service";
import { getInversionistasPorNemonico } from "modules/gestion-emisiones/services/emisionDetalle.service";

export interface RevisionDetalleData {
  emision: any;
  inversionistas: any[];
}

export const useRevisionDetailQuery = (emisionId: string) => {
  return useQuery({
    queryKey: ["revision-detalle", emisionId],
    queryFn: async () => {
      const [detalleResponse, inversionistasResponse] = await Promise.all([
        getEmisionDetalle(emisionId),
        getInversionistasPorNemonico(emisionId),
      ]);
      const emision = detalleResponse.data;
      const rawInversionistas = inversionistasResponse?.data ?? [];
      return {
        emision,
        inversionistas: rawInversionistas,
      } as RevisionDetalleData;
    },
    enabled: !!emisionId,
  });
};
