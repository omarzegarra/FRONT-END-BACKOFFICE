import { useQuery } from "@tanstack/react-query";
import { getVistasPanelService } from "../service/monthly-payments.service";
import {
  adaptBancoOptions,
  adaptFondoOptions,
  adaptTrxOptions,
} from "../adapter/format-combos-historical.adapter";

// Carga las vistas/combos del panel (Api 1) según estado.
// estado = 0 -> Panel de Gastos ; estado = 1 -> Reporte Histórico.
export const useVistasPanel = (estado: number) => {
  const { data, isFetching, refetch } = useQuery({
    queryKey: ["vistas-panel", estado],
    queryFn: async () => {
      const response = await getVistasPanelService(estado);
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // los combos cambian poco; cachea 5 min
  });

  return {
    isFetchingVistas: isFetching,
    fondoOptions: adaptFondoOptions(data),
    trxOptions: adaptTrxOptions(data),
    bancoOptions: adaptBancoOptions(data),
    rawVistas: data,
    refetchVistas: refetch,
  };
};
