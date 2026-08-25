import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registrarPagoCuota } from "modules/gestion-emisiones/services/cronograma.service";
import type { RegistrarPagoCuotaRequest } from "modules/gestion-emisiones/types/cronograma.types";

export const useRegistrarPagoMutation = (emisionId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (
      payload: RegistrarPagoCuotaRequest | RegistrarPagoCuotaRequest[],
    ) => {
      const payloads = Array.isArray(payload) ? payload : [payload];
      const [firstPayload, ...remainingPayloads] = payloads;
      if (!firstPayload) {
        throw new Error("No se recibió información para registrar el pago.");
      }

      let lastResponse = await registrarPagoCuota(firstPayload);
      if (!lastResponse?.success) return lastResponse;

      for (const item of remainingPayloads) {
        lastResponse = await registrarPagoCuota(item);
        if (!lastResponse?.success) return lastResponse;
      }

      return lastResponse;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cronograma-consolidado", emisionId],
      });
    },
  });
};
