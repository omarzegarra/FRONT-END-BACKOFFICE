import { useQuery } from "@tanstack/react-query";
import { getAllTipoServicio } from "../services/tipo-servicio.service";
import { ITipoServicioItem } from "../interfaces/response/solicitud.interface";

export const useGetTipoServiciosQuery = () => {
  return useQuery({
    queryKey: ["notarias-tipo-servicios"],
    queryFn: async (): Promise<ITipoServicioItem[]> => {
      const res = await getAllTipoServicio();
      return res.data ?? [];
    },
    staleTime: 5 * 60 * 1000,
  });
};
