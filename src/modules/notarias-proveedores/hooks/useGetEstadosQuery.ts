import { useQuery } from "@tanstack/react-query";
import { getEstadosSolicitud } from "../services/solicitud.service";
import { IEstadoItem } from "../interfaces/response/solicitud.interface";

export const useGetEstadosQuery = () => {
  return useQuery({
    queryKey: ["notarias-estados-solicitud"],
    queryFn: async (): Promise<IEstadoItem[]> => {
      const res = await getEstadosSolicitud();
      return (res.data ?? []).filter((e) => e.codigo !== "2");
    },
    staleTime: 5 * 60 * 1000,
  });
};
