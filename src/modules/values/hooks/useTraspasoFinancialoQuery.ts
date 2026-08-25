import { useQuery } from "@tanstack/react-query";
import { obtenerFacturasPorUsuario, ISearchInvoicesRequest } from "../services/traspaso-financialo.service";

export const useTraspasoFinancialoQuery = (request: ISearchInvoicesRequest, enabledQuery: boolean) => {
  const {
    data = { content: [], totalElements: 0, totalPages: 0 },
    isFetching: isFetchingFacturas,
    ...rest
  } = useQuery({
    queryKey: ["get-facturas-traspaso", request],
    queryFn: async () => {
      if (!enabledQuery) return { content: [], totalElements: 0, totalPages: 0 };
      const response = await obtenerFacturasPorUsuario(request);
      
      // Adaptamos de forma robusta según el formato que retorne el Backend
      if (Array.isArray(response)) {
        return {
          content: response,
          totalElements: response.length,
          totalPages: 1
        };
      }
      
      // Si el backend envuelve la paginación dentro de un objeto "data" (ej. response.data.content)
      let target = response;
      if (response && response.data && !Array.isArray(response.data)) {
        target = response.data;
      } else if (response && response.data && Array.isArray(response.data)) {
        return {
          content: response.data,
          totalElements: response.data.length,
          totalPages: 1
        };
      }
      
      const content = Array.isArray(target?.content) 
        ? target.content 
        : Array.isArray(target) 
        ? target 
        : [];
        
      const totalElements = target?.totalElements ?? target?.totalElement ?? content.length;
      const totalPages = target?.totalPages ?? 1;

      return {
        content,
        totalElements,
        totalPages
      };
    },
    enabled: enabledQuery,
  });

  return {
    dataFacturas: data.content,
    totalElements: data.totalElements,
    totalPages: data.totalPages,
    isFetchingFacturas,
    ...rest
  };
};
