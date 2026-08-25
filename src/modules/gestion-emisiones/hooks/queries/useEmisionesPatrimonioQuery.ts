import { useQuery } from "@tanstack/react-query";
import { getEmisionesPatrimonio } from "modules/gestion-emisiones/services/patrimonios.service";
import { PatrimonioEmisionResponse } from "modules/gestion-emisiones/types/patrimonioPosicion.types";
import {
  invalidBackendResponse,
  reportGestionEmisionesError,
} from "modules/gestion-emisiones/utils/requestError.utils";

export const useEmisionesPatrimonioQuery = (codsubg: string | null) =>
  useQuery({
    queryKey: ["emisionesPatrimonio", codsubg],
    queryFn: async (): Promise<PatrimonioEmisionResponse[]> => {
      try {
        const response = await getEmisionesPatrimonio(codsubg!);
        if (!response?.success || !Array.isArray(response.data)) {
          throw invalidBackendResponse(
            "consultar las emisiones del patrimonio",
            response,
          );
        }
        return response.data.map((item: any) => ({
          nemonico: String(item.nemonico ?? "").trim(),
          numeroEmision: Number(item.numeroEmision ?? 0),
          valorNominal: Number(item.valorNominal ?? 0),
          valorFuturo: Number(item.valorFuturo ?? 0),
          valorActual: Number(item.valorActual ?? 0),
          moneda: item.moneda === "USD" ? "USD" : "PEN",
          fest24: Number(item.fest24 ?? 0),
          tipoInstrumento: String(item.tipoInstrumento ?? "").trim(),
          fechaEmision: String(item.fechaEmision ?? "").trim(),
        }));
      } catch (error) {
        reportGestionEmisionesError(
          "consulta de emisiones del patrimonio",
          error,
        );
        throw error;
      }
    },
    enabled: Boolean(codsubg),
    staleTime: 60_000,
    retry: false,
  });
