import { useQuery } from "@tanstack/react-query";
import { getClientesAll } from "../services/solicitud.service";
import { IClienteItem } from "../interfaces/response/solicitud.interface";

export const useGetClientesQuery = (empresaId: number | null) => {
  return useQuery({
    queryKey: ["notarias-clientes", { empresaId }],
    queryFn: async (): Promise<IClienteItem[]> => {
      const res = await getClientesAll({ empresaId });
      return res.data ?? [];
    },
    enabled: Boolean(empresaId),
  });
};
