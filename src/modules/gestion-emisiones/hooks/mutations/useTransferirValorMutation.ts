import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { postTransferirValor } from "modules/gestion-emisiones/services/valores.service";

export const useTransferirValorMutation = (emisionId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      fromId,
      toId,
      quantity,
    }: {
      fromId: string;
      toId: string;
      quantity: number;
    }) =>
      postTransferirValor(emisionId, {
        codigoClienteOrigen: Number(fromId),
        codigoClienteDestino: Number(toId),
        cantidad: quantity,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["valores-inversionistas", emisionId],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionistasPosicion"],
      });
      queryClient.invalidateQueries({
        queryKey: ["inversionesInversionista"],
      });
      toast.success(
        "Transferencia exitosa. Los valores afectados pasaron a estado pendiente y requieren aprobación.",
      );
    },
  });
};
