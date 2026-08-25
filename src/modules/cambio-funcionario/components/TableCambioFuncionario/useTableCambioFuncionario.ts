import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useCambioFuncionarioStore } from "../../store/useCambioFuncionarioStore";
import { listarClientesCambioFuncionario } from "../../services/cambio-funcionario.service";
import { useCambioFuncionario } from "../../provider/CambioFuncionarioProvider";

export const useTableCambioFuncionario = () => {
  const bodyRequest = useCambioFuncionarioStore((state) => state.bodyRequest);
  const urlParams = useCambioFuncionarioStore((state) => state.urlParams);
  const setUrlParams = useCambioFuncionarioStore((state) => state.setUrlParams);
  const resetStore = useCambioFuncionarioStore((state) => state.reset);

  const { resetSelectedClients } = useCambioFuncionario();

  const [totalRegistros, setTotalRegistros] = useState(0);
  const [totalPaginas, setTotalPaginas] = useState(0);

  const { data = [], isFetching } = useQuery({
    queryKey: ["cambio-funcionario-clientes", { bodyRequest, urlParams }],
    queryFn: async () => {
      if (!bodyRequest.codemp) return [];
      const response = await listarClientesCambioFuncionario({
        codemp: bodyRequest.codemp,
        codigoCliente: bodyRequest.codigoCliente,
        nroDocumento: bodyRequest.nroDocumento,
        nombres: bodyRequest.nombres,
        pagina: urlParams.page,
        limite: urlParams.size,
      });
      setTotalRegistros(response.data.totalRegistros);
      setTotalPaginas(response.data.totalPaginas);
      resetSelectedClients();
      return response.data.data;
    },
  });

  useEffect(() => {
    return () => {
      resetStore();
    };
  }, []);

  return {
    data,
    isFetching,
    totalRegistros,
    totalPaginas,
    urlParams,
    setUrlParams,
    bodyRequest,
  };
};
