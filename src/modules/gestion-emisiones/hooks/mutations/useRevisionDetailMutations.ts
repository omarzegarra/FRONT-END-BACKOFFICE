import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import {
  putAutorizarEmision,
  putRechazarEmision,
} from "modules/gestion-emisiones/services/emisionDetalle.service";
import type { RevisionDetalleData } from "modules/gestion-emisiones/hooks/queries/useRevisionDetailQuery";

export const useRevisionDetailMutations = (emisionId: string) => {
  const queryClient = useQueryClient();

  const sincronizarEstado = async (estado: "Autorizado" | "Rechazado") => {
    queryClient.setQueryData<RevisionDetalleData>(
      ["revision-detalle", emisionId],
      (actual) =>
        actual ? { ...actual, emision: { ...actual.emision, estado } } : actual,
    );

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["revision-detalle", emisionId],
      }),
      queryClient.invalidateQueries({ queryKey: ["emisiones"] }),
    ]);
  };

  const aprobarMutation = useMutation({
    mutationFn: () => putAutorizarEmision(emisionId),
    onSuccess: async () => {
      toast.success("Emisión aprobada exitosamente");
      await sincronizarEstado("Autorizado");
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "No se pudo aprobar la emisión.";
      toast.error(msg);
    },
  });

  const rechazarMutation = useMutation({
    mutationFn: (motivo?: string) =>
      putRechazarEmision(emisionId, motivo ?? ""),
    onSuccess: async () => {
      toast.success("Emisión rechazada exitosamente");
      await sincronizarEstado("Rechazado");
    },
    onError: (error: any) => {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "No se pudo rechazar la emisión.";
      toast.error(msg);
    },
  });

  return {
    aprobar: aprobarMutation.mutateAsync,
    isAproving: aprobarMutation.isPending,
    rechazar: rechazarMutation.mutateAsync,
    isRejecting: rechazarMutation.isPending,
  };
};
