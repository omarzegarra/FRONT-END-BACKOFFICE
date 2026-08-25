import { useQuery } from "@tanstack/react-query";
import { getEmpresasRegistroCliente } from "modules/customer-registration/services/jurical-person.service";
import { IEmpresaRegistroCliente } from "modules/customer-registration/interface/response/empresas-registro-cliente.interface";

export const useGetEmpresasRegistroCliente = (
  codigoEmpresa: string,
  codigoCliente: string,
) => {
  const { data, isLoading } = useQuery({
    queryKey: ["empresas-registro-cliente", codigoEmpresa, codigoCliente],
    queryFn: () => getEmpresasRegistroCliente({ codigoEmpresa, codigoCliente }),
    enabled: !!codigoEmpresa && !!codigoCliente,
  });

  const empresas: IEmpresaRegistroCliente[] = data?.data ?? [];

  return { empresas, isLoading };
};
