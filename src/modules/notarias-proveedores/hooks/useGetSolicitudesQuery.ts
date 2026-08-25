import { useQuery } from "@tanstack/react-query";
import { getListSolicitudes, getListSolicitudesDashboard } from "../services/solicitud.service";
import { ISolicitudListRequest } from "../interfaces/request/solicitud.interface";
import { ISolicitudItem, ISolicitudResumenData } from "../interfaces/response/solicitud.interface";

interface SolicitudesQueryResult {
  data: ISolicitudItem[];
  totalItems: number;
  resumen: ISolicitudResumenData;
  isFetching: boolean;
  isFetchingResumen: boolean;
}

export const useGetSolicitudesQuery = (
  body: ISolicitudListRequest,
  pagination: { page: number; size: number },
  options: { enableResumen?: boolean } = {}
): SolicitudesQueryResult => {
  const { enableResumen = false } = options;

  const requestBody: ISolicitudListRequest = {
    ...body,
    paginacion: {
      pagina: pagination.page,
      registrosPorPagina: pagination.size,
      totalRegistros: 1,
    },
  };

  const listQuery = useQuery({
    queryKey: ["notarias-solicitudes-list", requestBody],
    queryFn: async () => {
      const res = await getListSolicitudes(requestBody);
      return res.data;
    },
    placeholderData: (prev) => prev,
    staleTime: 5 * 60 * 1000,
  });

  const dashboardQuery = useQuery({
    queryKey: ["notarias-solicitudes-dashboard", requestBody],
    queryFn: async () => {
      const res = await getListSolicitudesDashboard(requestBody);
      return res.data?.data;
    },
    enabled: enableResumen,
    placeholderData: (prev) => prev,
  });

  return {
    data: listQuery.data?.data ?? [],
    totalItems: listQuery.data?.totalItems ?? 0,
    resumen: dashboardQuery.data ?? { agrupadoPorEstado: {}, agrupadoPorRazonSocial: {} },
    isFetching: listQuery.isFetching,
    isFetchingResumen: dashboardQuery.isFetching,
  };
};
