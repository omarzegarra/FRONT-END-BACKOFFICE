import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  getInversionistasPorNemonico,
  putAutorizarValoresInversionista,
  putRechazarValoresInversionista,
} from "modules/gestion-emisiones/services/emisionDetalle.service";

export const useRevisionValores = (
  patrimonioSlug: string,
  emisionId: string,
) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [accionRealizada, setAccionRealizada] = useState(false);

  const { data: inversionistasBackend = [] } = useQuery({
    queryKey: ["inversionistasPorNemonico", emisionId],
    queryFn: async () => {
      const res = await getInversionistasPorNemonico(emisionId);
      if (res?.success && Array.isArray(res?.data)) {
        return res.data;
      }
      return [];
    },
    enabled: !!emisionId,
  });

  const investors = inversionistasBackend.map((inv: any) => ({
    id: inv.codCliente ?? inv.nroRegistro,
    name: inv.nombreInversionista ?? "Sin Nombre",
    quantity: inv.cantidadValores ?? 0,
    valorNominal: inv.valorNominal ?? 0,
    estado: inv.estado,
    codInversion: inv.codInversion,
  }));

  const hasPendientes = investors.some(
    (inv: any) => inv.estado === null || inv.estado === "" || inv.estado === 0,
  );

  const { mutateAsync: aprobar, isPending: isAprobando } = useMutation({
    mutationFn: async () => {
      return putAutorizarValoresInversionista(emisionId);
    },
    onSuccess: () => {
      setAccionRealizada(true);
      queryClient.invalidateQueries({
        queryKey: ["inversionistasPorNemonico", emisionId],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionistasPosicion"],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionesInversionista"],
      });
      toast.success(
        "Se aprobó correctamente la actualización de inversionistas",
      );
    },
    onError: (err: any) => {
      toast.error(err?.message || "Error al aprobar inversionistas");
    },
  });

  const { mutateAsync: rechazar, isPending: isRechazando } = useMutation({
    mutationFn: async (motivo: string) => {
      return putRechazarValoresInversionista(emisionId, motivo);
    },
    onSuccess: () => {
      setAccionRealizada(true);
      queryClient.invalidateQueries({
        queryKey: ["inversionistasPorNemonico", emisionId],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionistasPosicion"],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionesInversionista"],
      });
      toast.success(
        "Se rechazó la actualización de inversionistas vinculados.",
      );
    },
    onError: (err: any) => {
      toast.error(err?.message || "Error al rechazar inversionistas");
    },
  });

  const handleBack = () => {
    router.push(`/intranet/gestion-emisiones/revision/${patrimonioSlug}`);
  };

  const handleAprobar = () => aprobar();

  const handleRechazar = (motivo: string) => rechazar(motivo);

  return {
    emisionData: null,
    investors,
    accionRealizada,
    hasPendientes,
    isAprobando,
    isRechazando,
    handleBack,
    handleAprobar,
    handleRechazar,
  };
};
