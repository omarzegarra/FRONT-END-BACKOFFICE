import { useState } from "react";
import { useRouter } from "next/navigation";
import { useValoresInversionistasQuery } from "modules/gestion-emisiones/hooks/queries/useValoresInversionistasQuery";
import { useTransferirValorMutation } from "modules/gestion-emisiones/hooks/mutations/useTransferirValorMutation";
import { useEmisionDetalleQuery } from "modules/gestion-emisiones/hooks/queries/useEmisionDetalleQuery";
import { normalizarMoneda } from "modules/gestion-emisiones/utils/format.utils";
import { toast } from "react-toastify";

export const useValoresDashboard = (
  patrimonioSlug: string,
  emisionId: string,
) => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transferError, setTransferError] = useState<string | null>(null);

  const { data: investors = [], isLoading } =
    useValoresInversionistasQuery(emisionId);
  const { data: emisionDetalle } = useEmisionDetalleQuery(emisionId);
  const monedaRaw =
    emisionDetalle?.moneda ??
    emisionDetalle?.CMON02 ??
    emisionDetalle?.cMON02 ??
    emisionDetalle?.data?.moneda ??
    emisionDetalle?.data?.CMON02 ??
    emisionDetalle?.data?.cMON02;
  const moneda = monedaRaw ? normalizarMoneda(monedaRaw) : null;
  const transferMutation = useTransferirValorMutation(emisionId);

  const handleBack = () => {
    router.push(`/intranet/gestion-emisiones/revision/${patrimonioSlug}`);
  };

  const transfer = async (params: {
    fromId: string;
    toId: string;
    quantity: number;
  }) => {
    setTransferError(null);
    try {
      await transferMutation.mutateAsync(params);
      setIsModalOpen(false);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ?? err?.message ?? "Error al transferir";
      setTransferError(message);
      toast.error(message, { position: "top-right" });
    }
  };

  return {
    investors,
    isLoading,
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    handleCloseModal: () => setIsModalOpen(false),
    transfer,
    handleTransfer: transfer,
    handlePerformTransfer: transfer,
    isTransferring: transferMutation.isPending,
    transferError,
    moneda,
    handleBack,
  };
};
