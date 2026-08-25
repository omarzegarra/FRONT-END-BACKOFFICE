import { useQuery } from "@tanstack/react-query";
import { getMaestroConfiguracion } from "../services/custody.service";
import { formatTipoInstrumentoAdapter } from "../modules/custody/adapter/format-select-custody.adapter";

export const useGetTipoInstrumento = () => {
  const { data: dataTipoInstrumento = [], isFetching: isFetchingTipoInstrumento } = useQuery({
    queryKey: ["getMaestroConfiguracion"],
    queryFn: async () => {
      const response = await getMaestroConfiguracion('9295');
      return formatTipoInstrumentoAdapter(response.data);
    },
    staleTime: 1000 * 60 * 10, // 10 min cache
  });

  return {
    dataTipoInstrumento,
    isFetchingTipoInstrumento,
  };
};
