import { useQuery } from "@tanstack/react-query";
import { getDocumentosExcepcionPorCliente } from "modules/customer-registration/services/jurical-person.service";

export const useGetDocumentosExcepcion = (
  codigoEmpresa: string,
  codigoCliente: string,
  enabled: boolean,
) => {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["documentos-excepcion", codigoEmpresa, codigoCliente],
    queryFn: async () => {
      const response = await getDocumentosExcepcionPorCliente({
        codigoEmpresa: Number(codigoEmpresa),
        codigoCliente: Number(codigoCliente),
      });

      return response.data.map((item) => ({
        label: item.descripcionCorta,
        value: item.tipoDocumento,
      }));
    },
    enabled: enabled && !!codigoEmpresa && !!codigoCliente,
    // Siempre se vuelve a consultar cada vez que se selecciona "Documentación".
    staleTime: 0,
    gcTime: 0,
  });

  return {
    documentosExcepcion: data ?? [],
    isLoading,
    isFetching,
  };
};
