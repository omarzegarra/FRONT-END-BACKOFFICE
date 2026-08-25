import { useState } from "react";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { addCampaignClients, getCampaignClients, removeCampaignClient } from "../../services/campaign-management.service";
import { CampaignClientAddRequest, CampaignClientResponse } from "../../interfaces/campaign.interface";

const PAGE_SIZE = 50;

export const useRecipientsCampaign = (campaignId: number) => {
  const [page, setPage] = useState(0);
  const queryClient = useQueryClient();

  const { data, isFetching } = useQuery({
    queryKey: ["campaign-clients", campaignId, page],
    queryFn: async () => {
      const response = await getCampaignClients(campaignId, page, PAGE_SIZE);
      return response.data;
    },
    enabled: !!campaignId,
  });

  const clients: CampaignClientResponse[] = data?.content ?? [];
  const totalPages = data?.totalPages ?? 0;
  const totalElements = data?.totalElements ?? 0;

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: clients,
    estimateSize: 50,
    overscan: 5,
  });

  const { mutate: removeClient, isPending: isRemoving } = useMutation({
    mutationFn: (clienteId: number) => removeCampaignClient(campaignId, clienteId),
    onSuccess: () => {
      toast.success("Cliente eliminado de la campaña");
      queryClient.invalidateQueries({ queryKey: ["campaign-clients", campaignId] });
    },
    onError: (error: any) => {
      toast.error(error.message ?? "Error al eliminar el cliente");
    },
  });

  const { mutate: addClients, isPending: isAdding } = useMutation({
    mutationFn: (newClients: CampaignClientAddRequest[]) => addCampaignClients(campaignId, newClients),
    onSuccess: () => {
      toast.success("Clientes agregados correctamente");
      queryClient.invalidateQueries({ queryKey: ["campaign-clients", campaignId] });
    },
    onError: (error: any) => {
      toast.error(error.message ?? "Error al agregar clientes");
    },
  });

  return {
    parentRef,
    virtualizer,
    dataTable: clients,
    isFetching,
    totalPages,
    totalElements,
    page,
    setPage,
    removeClient,
    isRemoving,
    addClients,
    isAdding,
  };
};
