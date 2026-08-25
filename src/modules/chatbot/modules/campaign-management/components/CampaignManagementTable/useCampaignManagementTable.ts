import { useState, useEffect } from "react";
import { useModal } from "@global/hooks/useModal";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { cancelCampaign, getCampaigns, sendCampaign, updateCampaign } from "../../services/campaign-management.service";
import { CampaignResponse, CampaignUpdateRequest } from "../../interfaces/campaign.interface";
import { useCampaignFilterStore } from "../../store/useCampaignFilterStore";

const isGatewayTimeout = (error: any) =>
  error?.status === 504 || error?.status === 502 || error?.code === 'ECONNABORTED';

export const useCampaignManagementTable = () => {
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [selectedCampaign, setSelectedCampaign] = useState<CampaignResponse | null>(null);
  const [campaignToEditId, setCampaignToEditId] = useState<number | null>(null);
  const [campaignToSend, setCampaignToSend] = useState<CampaignResponse | null>(null);
  const queryClient = useQueryClient();
  const { filters } = useCampaignFilterStore();

  const editModal = useModal();
  const sendModal = useModal();

  // Resetear página cuando cambia el filtro o el tamaño de página
  useEffect(() => {
    setPage(0);
  }, [filters, pageSize]);

  // Cargar todos los registros de una vez para que filtros y paginación funcionen sobre el total
  const { data, isFetching } = useQuery({
    queryKey: ["campaigns-all"],
    queryFn: async () => {
      const response = await getCampaigns(0, 5000);
      return response.data;
    },
    staleTime: 30_000,
    refetchInterval: (query) => {
      const campaigns = query.state.data?.content ?? [];
      return campaigns.some((c: CampaignResponse) => c.estado === 'ENVIANDO') ? 5000 : false;
    },
  });

  const allCampaigns = data?.content ?? [];
  const campaignToEdit = campaignToEditId !== null
    ? (allCampaigns.find((c) => c.id === campaignToEditId) ?? null)
    : null;

  // Filtrar sobre el total de campañas
  const filteredCampaigns = allCampaigns.filter((c) => {
    if (filters.nombre && !c.nombre.toLowerCase().includes(filters.nombre.toLowerCase())) return false;
    if (filters.estado && c.estado !== filters.estado) return false;
    if (filters.fechaEnvio && !c.fechaEnvio?.startsWith(filters.fechaEnvio)) return false;
    return true;
  });

  // Paginación client-side sobre los resultados filtrados
  const totalElements = filteredCampaigns.length;
  const totalPages = Math.ceil(totalElements / pageSize);
  const pagedCampaigns = filteredCampaigns.slice(page * pageSize, (page + 1) * pageSize);

  const { parentRef, virtualizer } = useVirtualizedRows({
    items: pagedCampaigns,
    estimateSize: 50,
    overscan: 5,
  });

  const modalDetailsMethods = useModal();

  const handleOpenDetails = (campaign: CampaignResponse) => {
    setSelectedCampaign(campaign);
    modalDetailsMethods.openModal();
  };

  const handleOpenEdit = (campaign: CampaignResponse) => {
    setCampaignToEditId(campaign.id);
    editModal.openModal();
  };

  const handleOpenSend = (campaign: CampaignResponse) => {
    setCampaignToSend(campaign);
    sendModal.openModal();
  };

  const { mutate: update, isPending: isUpdating } = useMutation({
    mutationFn: ({ id, body }: { id: number; body: CampaignUpdateRequest }) =>
      updateCampaign(id, body),
    onSuccess: (_data, { id, body }) => {
      toast.success("Campaña actualizada correctamente");
      editModal.closeModal();
      if (!body.fechaEnvio) {
        sendCampaign(id)
          .catch((err) => {
            if (!isGatewayTimeout(err)) toast.error(err.message ?? "Error al enviar la campaña");
          })
          .finally(() => queryClient.invalidateQueries({ queryKey: ["campaigns-all"] }));
      } else {
        queryClient.invalidateQueries({ queryKey: ["campaigns-all"] });
      }
    },
    onError: (error: any) => {
      toast.error(error.message ?? "Error al actualizar la campaña");
    },
  });

  const { mutate: cancel, isPending: isCancelling } = useMutation({
    mutationFn: (id: number) => cancelCampaign(id),
    onSuccess: () => {
      toast.success("Campaña cancelada correctamente");
      queryClient.invalidateQueries({ queryKey: ["campaigns-all"] });
    },
    onError: (error: any) => {
      toast.error(error.message ?? "Error al cancelar la campaña");
    },
  });

  const { mutate: send, isPending: isSending } = useMutation({
    mutationFn: (id: number) => sendCampaign(id),
    onSuccess: (response) => {
      toast.success(response.data?.mensaje ?? "Envío iniciado correctamente");
      queryClient.invalidateQueries({ queryKey: ["campaigns-all"] });
      sendModal.closeModal();
    },
    onError: (error: any) => {
      if (isGatewayTimeout(error)) {
        toast.info("El envío está siendo procesado. El estado se actualizará en unos momentos.");
        queryClient.invalidateQueries({ queryKey: ["campaigns-all"] });
        sendModal.closeModal();
      } else {
        toast.error(error.message ?? "Error al enviar la campaña");
      }
    },
  });

  return {
    parentRef,
    virtualizer,
    dataTable: pagedCampaigns,
    isFetching,
    totalPages,
    totalElements,
    page,
    setPage,
    pageSize,
    setPageSize,
    modalDetailsMethods,
    selectedCampaign,
    handleOpenDetails,
    editModal,
    campaignToEdit,
    handleOpenEdit,
    update,
    isUpdating,
    sendModal,
    campaignToSend,
    handleOpenSend,
    send,
    isSending,
    cancel,
    isCancelling,
  };
};
