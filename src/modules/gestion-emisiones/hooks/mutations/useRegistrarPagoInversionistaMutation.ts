import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { registrarPagoInversionista } from "modules/gestion-emisiones/services/pagos-inversionista.service";
import type { RegistrarPagoInversionistaRequest } from "modules/gestion-emisiones/types/patrimonioPosicion.types";

export const useRegistrarPagoInversionistaMutation = () => {
  return useMutation({
    mutationFn: (payload: RegistrarPagoInversionistaRequest) =>
      registrarPagoInversionista(payload),
    onError: (error: any) => {
      const message = error?.message ?? "No se pudo registrar el pago.";
      toast.error(message);
    },
  });
};
