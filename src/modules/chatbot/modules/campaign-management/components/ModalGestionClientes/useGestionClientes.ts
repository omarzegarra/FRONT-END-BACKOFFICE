import { useState } from 'react'; // pageSize only
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import {
  createClient,
  deleteClient,
  getClients,
  toggleClientChatbot,
  updateClient,
} from '../../services/client.service';
import { ClientCreateRequest, ClientUpdateRequest } from '../../interfaces/campaign.interface';
import { useLoaderStore } from '@global/store/loader/useLoader';
import { useProspectosFilterStore } from '../../store/useProspectosFilterStore';

export const useGestionClientes = () => {
  const [pageSize, setPageSizeState] = useState(20);
  const queryClient = useQueryClient();
  const setLoader = useLoaderStore((state) => state.setLoader);
  const { filters, page, setPage, resetPage } = useProspectosFilterStore();

  const setPageSize = (size: number) => {
    setPageSizeState(size);
    resetPage();
  };

  const { data, isFetching } = useQuery({
    queryKey: ['clients', page, pageSize, filters],
    queryFn: async () => {
      const res = await getClients(page, pageSize, {
        recibirChatbot:
          filters.recibirChatbot === 'true' ? true :
          filters.recibirChatbot === 'false' ? false :
          undefined,
        q:         filters.telefono?.trim() || filters.nombre?.trim() || undefined,
        origen:    filters.origen    || undefined,
        contactado:
          filters.contactado === 'true' ? true :
          filters.contactado === 'false' ? false :
          undefined,
        fechaDesde: filters.fechaDesde || undefined,
        fechaHasta: filters.fechaHasta || undefined,
      });
      return res.data;
    },
    placeholderData: keepPreviousData,
  });

  const clients = data?.content ?? [];

  const totalPages = data?.totalPages ?? 0;
  const totalElements = data?.totalElements ?? 0;

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['clients'] });

  const { mutate: addClient, isPending: isAdding } = useMutation({
    mutationFn: (body: ClientCreateRequest) => {
      setLoader(true);
      return createClient(body);
    },
    onSuccess: () => {
      toast.success('Prospecto registrado correctamente');
      invalidate();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? 'Error al registrar el prospecto');
    },
    onSettled: () => setLoader(false),
  });

  const { mutate: removeClient } = useMutation({
    mutationFn: (id: number) => deleteClient(id),
    onSuccess: () => {
      toast.success('Prospecto eliminado');
      invalidate();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? 'Error al eliminar el prospecto');
    },
  });

  const { mutate: editClient, isPending: isEditing } = useMutation({
    mutationFn: ({ id, body }: { id: number; body: ClientUpdateRequest }) => updateClient(id, body),
    onSuccess: () => {
      toast.success('Prospecto actualizado correctamente');
      invalidate();
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? 'Error al actualizar el prospecto');
    },
  });

  const { mutate: toggleChatbot } = useMutation({
    mutationFn: ({
      id,
      habilitado,
      field = 'recibirChatbot',
    }: {
      id: number;
      habilitado: boolean;
      field?: 'recibirChatbot' | 'contactado';
    }) =>
      field === 'contactado'
        ? updateClient(id, { contactado: habilitado })
        : toggleClientChatbot(id, habilitado),
    onSuccess: () => invalidate(),
    onError: (error: any) => {
      toast.error(error?.response?.data?.message ?? 'Error al cambiar el estado');
    },
  });

  return {
    clients,
    isFetching,
    totalPages,
    totalElements,
    page,
    setPage,
    pageSize,
    setPageSize,
    addClient,
    isAdding,
    removeClient,
    editClient,
    isEditing,
    toggleChatbot,
  };
};
