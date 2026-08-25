import { useQuery } from '@tanstack/react-query';
import { buscarClientesOrdenes } from '../services/clientes-ordenes.service';

export const useClientesOrdenesQuery = (texto: string) => {
  const { data: clienteOptions = [], isFetching: isFetchingClientes } = useQuery({
    queryKey: ['clientes-ordenes', texto],
    queryFn: async () => {
      const res = await buscarClientesOrdenes(texto);
      return res.data.map((c) => ({
        label: `${c.codigo} - ${c.nombre}`,
        value: c.codigo,
      }));
    },
    enabled: texto.length >= 2,
  });

  return { clienteOptions, isFetchingClientes };
};
