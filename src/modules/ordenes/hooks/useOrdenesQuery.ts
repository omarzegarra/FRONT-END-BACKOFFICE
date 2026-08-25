import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { IBusquedaOrdenesRequest } from '../interfaces/request/ordenes.interface';
import { buscarOrdenes } from '../services/ordenes.service';

interface Props {
  bodyRequest: IBusquedaOrdenesRequest;
  page: number;
  size: number;
  enabled: boolean;
}

export const useOrdenesQuery = ({ bodyRequest, page, size, enabled }: Props) => {
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const { data: ordenes = [], isFetching, ...rest } = useQuery({
    queryKey: ['busqueda-ordenes', { page, size, bodyRequest }],
    queryFn: async () => {
      const response = await buscarOrdenes(bodyRequest, page - 1, size);
      setTotalPages(response.data.totalPages);
      setTotalElements(response.data.totalElements);
      return response.data.content;
    },
    enabled,
  });

  return { ordenes, isFetching, totalPages, totalElements, ...rest };
};
