import { useSaldoPendienteQuery } from "modules/gestion-emisiones/hooks/queries/useSaldoPendienteQuery";
import { useCronogramaTotalesQuery } from "modules/gestion-emisiones/hooks/queries/useCronogramaTotalesQuery";
import { useReprogramarMutation } from "modules/gestion-emisiones/hooks/mutations/useReprogramarMutation";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import type { ReprogramarPayload } from "modules/gestion-emisiones/shared/reprogramar-cronograma/types/reprogramacion.types";
import { reportGestionEmisionesError } from "modules/gestion-emisiones/utils/requestError.utils";

export const useReprogramar = (nemonico: string, enabled: boolean = false) => {
  const queryClient = useQueryClient();
  const usuario = useAuthStore((state) => state.user);
  const {
    data: saldoInfo,
    isLoading: isSaldoLoading,
    isSuccess: isSaldoSuccess,
  } = useSaldoPendienteQuery(nemonico, enabled);
  const { data: totalesData, isLoading: isTotalesLoading } =
    useCronogramaTotalesQuery(nemonico, enabled);

  const reprogramarMutation = useReprogramarMutation(nemonico);

  const reprogramar = async (payload: ReprogramarPayload) => {
    try {
      await reprogramarMutation.mutateAsync({
        ...payload,
        usuario: usuario || "SISTEMA",
      });
      toast.success("Cronograma reprogramado exitosamente.");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["revision-detalle", nemonico],
        }),
        queryClient.invalidateQueries({
          queryKey: ["cronograma-versiones", nemonico],
        }),
        queryClient.invalidateQueries({
          queryKey: ["configuracion-cronograma", nemonico],
        }),
        queryClient.invalidateQueries({
          queryKey: ["saldo-pendiente", nemonico],
        }),
        queryClient.invalidateQueries({
          queryKey: ["cronograma-totales-reprogramar", nemonico],
        }),
      ]);
    } catch (error: any) {
      const respuesta = error?.response?.data;
      const msg =
        respuesta?.errors?.[0] ||
        respuesta?.message ||
        error?.message ||
        "No se pudo reprogramar el cronograma.";
      reportGestionEmisionesError("reprogramación del cronograma", error, msg);
      throw error;
    }
  };

  return {
    saldoInfo,
    totales: totalesData ?? null,
    isTotalesLoading,
    isSaldoLoading,
    isSaldoSuccess,
    reprogramar,
    isReprogramando: reprogramarMutation.isPending,
  };
};
